import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { AppointmentService } from 'src/app/services/dashboard/appointments.service';
import { ReschduleModalComponent } from 'src/app/components/dialogue/reschdule-modal/reschdule-modal.component'
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  selectedAppointment: any = null; // Track selected appointment for rescheduling
  availableTimes: string[] = [];
  bookedTimes: string[] = [];
  minDate: string = new Date().toISOString().split('T')[0];

  constructor(private dialog: MatDialog,private appointmentService: AppointmentService) { }

  ngOnInit(): void {
    this.appointments=[];
    this.selectedAppointment=null;
    this.allAppointments();
  }

  appointments = [];

  medicalRecords = [
    { id: 1, date: '2024-12-20', type: 'Blood Test' },
    { id: 2, date: '2024-12-18', type: 'X-Ray' }
  ];

  opendialog(){
    const dialogRef = this.dialog.open(ReschduleModalComponent,{
      hasBackdrop: true,
      data: {selectedAppointment: this.selectedAppointment}
    });

    dialogRef.afterClosed().subscribe(result=>{
      console.log(result);
      this.ngOnInit()
    })
  }

  allAppointments(){
    this.appointmentService.getAppointments().subscribe((ele)=>{
      this.appointments = ele;
    })
  }

  // Methods to handle appointment actions
  openRescheduleModal(appointment) {
    this.selectedAppointment = { ...appointment };    // Navigate to reschedule page or show a modal
    this.opendialog();
  }

  closeRescheduleModal(): void {
    this.selectedAppointment = null;
  }

  submitReschedule(): void {
    if (this.selectedAppointment && this.selectedAppointment.newDate && this.selectedAppointment.newTime) {
      this.appointmentService
        .rescheduleAppointment(this.selectedAppointment.id, this.selectedAppointment.newDate, this.selectedAppointment.newTime)
        .subscribe(
          (response) => {
            console.log('Appointment rescheduled', response);
            this.ngOnInit(); // Refresh the appointments list
            this.closeRescheduleModal(); // Close the modal
          },
          (error) => {
            console.error('Error rescheduling appointment', error);
          }
        );
    }
  }

  cancel(id: number): void {
    this.appointmentService.cancelAppointment(id).subscribe(
      (response) => {
        console.log('Appointment canceled', response);
        this.ngOnInit(); // Refresh the appointments list
      },
      (error) => {
        console.error('Error canceling appointment', error);
      }
    );
  }

  downloadRecord(id: number) {
    console.log('Downloading medical record', id);
    // Implement download logic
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
