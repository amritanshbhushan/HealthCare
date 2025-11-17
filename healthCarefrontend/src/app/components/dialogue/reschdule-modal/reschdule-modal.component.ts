import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AppointmentService } from 'src/app/services/dashboard/appointments.service';

@Component({
  selector: 'app-reschdule-modal',
  templateUrl: './reschdule-modal.component.html',
  styleUrls: ['./reschdule-modal.component.scss']
})
export class ReschduleModalComponent implements OnInit {
  availableTimes: string[] = [];
  bookedTimes: string[] = [];
  minDate: string = new Date().toISOString().split('T')[0];
  constructor(public dialogRef: MatDialogRef<ReschduleModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  public appointmentService: AppointmentService) { }

  selectedAppointment= this.data.selectedAppointment;
  ngOnInit(): void {
  }
  accept(){
    this.submitReschedule();
  }

  submitReschedule(): void {
    if (this.selectedAppointment && this.selectedAppointment.newDate && this.selectedAppointment.newTime) {
      this.appointmentService
        .rescheduleAppointment(this.selectedAppointment.id, this.selectedAppointment.newDate, this.selectedAppointment.newTime)
        .subscribe(
          (response) => {
            console.log('Appointment rescheduled', response);
            this.dialogRef.close(true)
          },
          (error) => {
            console.error('Error rescheduling appointment', error);
          }
        );
    }
  }

  onNoClick(){
    this.dialogRef.close();
  }

  onDateSelect(): void {
    if (this.selectedAppointment.newDate) {
      this.appointmentService.getBookedTimes(this.selectedAppointment.doctor, this.selectedAppointment.newDate).subscribe(
        (response) => {
          // Get booked times
          this.bookedTimes = response.map((item: any) => item.time);

          // Generate all possible times (e.g., 9 AM to 5 PM)
          const allTimes = this.generateAvailableTimes();

          // Filter out booked times
          this.availableTimes = allTimes.filter((time) => !this.bookedTimes.includes(time));
        },
        (error) => {
          console.error('Error fetching available times', error);
        }
      );
    }
  }

  generateAvailableTimes(): string[] {
    const times = [];
    const startHour = 9;
    const endHour = 17; // 5 PM

    for (let hour = startHour; hour <= endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const formattedTime = `${hour}:${minute === 0 ? '00' : '30'}`;
        times.push(formattedTime);
      }
    }
    return times;
  }

}
