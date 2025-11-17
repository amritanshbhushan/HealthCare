import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }
  private apiUrl = 'http://localhost:8080/api/user'; // URL of the backend

  registerUser(user: any): Observable<any> {
    console.log("objectsent", user);
    return this.http.post<any>(this.apiUrl, user, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  login(email, password, role) {
    let obj={
      email:email,
      password:password,
      role: role
    }
    return this.http.post<any>(this.apiUrl+'/login',obj);
  }

  updateUserProfile(user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/updateUsers`, user);
  }

  getAllUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/all`);
  }

  getUserById(userId: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${userId}`);
  }

  deleteUser (userId: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${userId}`);
  }

  updateUserRole(userId: string, newRole: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${userId}/role`, { role: newRole });
  }

  getUserStatistics(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/statistics`);
  }

  addContent(content: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/content`, content);
  }

  updateContent(contentId: string, content: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/content/${contentId}`, content);
  }

  deleteContent(contentId: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/content/${contentId}`);
  }

  // System Settings
  updateSystemSettings(settings: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/settings`, settings);
  }

  // Security and Permissions
  getAuditLogs(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/audit-logs`);
  }

  // Support and Feedback
  getFeedback(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/feedback`);
  }

  respondToSupportTicket(ticketId: string, response: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/tickets/${ticketId}/respond`, response);
  }

}
