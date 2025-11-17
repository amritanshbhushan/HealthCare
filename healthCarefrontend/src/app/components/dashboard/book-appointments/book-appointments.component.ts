import { Component, OnInit } from '@angular/core';
import { AppointmentService } from 'src/app/services/dashboard/appointments.service';

@Component({
  selector: 'app-book-appointments',
  templateUrl: './book-appointments.component.html',
  styleUrls: ['./book-appointments.component.scss']
})
export class BookAppointmentsComponent implements OnInit {
  appointment = {
    doctor: '',
    date: '',
    time: '',
    userId: ''
  };
  doctors = [
    { name: 'Dr. Smith', id: 1 },
    { name: 'Dr. Johnson', id: 2 },
    { name: 'Dr. Williams', id: 3 }
  ]; // Replace with actual doctor list from backend if necessary

  availableTimes: string[] = []; // List of all available times
  bookedTimes: string[] = []; // List of booked times
  minDate: string = new Date().toISOString().split('T')[0];
  isDoctorSelected: boolean = false;

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.appointment.date = '';
    this.appointment.time = '';
  }

  onDoctorSelect(): void {
    this.isDoctorSelected = true;
    this.appointment.date = ''; // Reset date and time when doctor is changed
    this.appointment.time = '';
    this.availableTimes = []; // Reset available times
    this.bookedTimes = []; // Reset booked times
  }

  onDateSelect(): void {
    if (this.appointment.date && this.appointment.doctor) {
      this.appointmentService.getBookedTimes(this.appointment.doctor, this.appointment.date).subscribe(
        (response) => {
          // Clear the previously booked times
          this.bookedTimes = response.map((item: any) => item.time); // Extract booked times

          // Generate all available times (example: 9 AM to 5 PM)
          const allTimes = this.generateAvailableTimes(); // Array of all possible times for that day

          // Filter out the booked times from all available times
          this.availableTimes = allTimes.filter((time) => !this.bookedTimes.includes(time));
        },
        (error) => {
          console.error('Error fetching available times', error);
        }
      );
    }
  }

  // Generate an array of possible appointment times (example: 9 AM to 5 PM)
  generateAvailableTimes(): string[] {
    const times = [];
    const startHour = 9;
    const endHour = 17; // 5 PM

    for (let hour = startHour; hour <= endHour; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const formattedTime = `${hour}:${minute === 0 ? '00' : '30'}`;
        if(formattedTime!="17:30"){
          times.push(formattedTime);
        }
      }
    }
    return times;
  }

  resetField(){
    this.appointment.doctor=""
    this.appointment.date="" 
    this.appointment.time="";
    this.isDoctorSelected = false;
  }

  bookAppointment(): void {
    const user = JSON.parse(localStorage.getItem('user'));
    this.appointment.userId = user.userId;
    if (this.appointment.doctor && this.appointment.date && this.appointment.time) {
      this.appointmentService.bookAppointment(this.appointment).subscribe(
        (response) => {
          this.resetField()
          console.log('Appointment booked successfully', response);
        },
        (error) => {
          console.error('Error booking appointment', error);
        }
      );
    } else {
      console.log('Please fill in all fields');
    }
  }
}
