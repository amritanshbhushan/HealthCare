import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private apiUrl = 'http://localhost:8080/api/appointments'; // Replace with your backend API URL

  constructor(private http: HttpClient) { }

  // Fetch all appointments
  getAppointments(): Observable<any[]> {
    const user = JSON.parse(localStorage.getItem('user'));
    return this.http.get<any[]>(`${this.apiUrl}`, {
      params: { userId: user.userId }
    });
  }

  // Reschedule an appointment
  rescheduleAppointment(id: number, newDate: string, newTime: string): Observable<any> {
    const body = { date: newDate, time: newTime };
    return this.http.put<any>(`${this.apiUrl}/${id}/reschedule`, body);
  }

  // Cancel an appointment
  cancelAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}/cancel`);
  }

  // Create a new appointment (optional)
  bookAppointment(appointment: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, appointment);
  }

  getBookedTimes(doctor: string, date: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/available-times`, {
      params: { doctor, date }
    });
  }
}
