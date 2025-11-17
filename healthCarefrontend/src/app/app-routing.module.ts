import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HomeComponent } from './components/dashboard/home/home.component';
import { AppointmentsComponent } from './components/dashboard/appointments/appointments.component';
import { ProfileSettingsComponent } from './components/dashboard/profile-settings/profile-settings.component';
import { HelpSupportComponent } from './components/dashboard/help-support/help-support.component';
import { MedicalRecordsComponent } from './components/dashboard/medical-records/medical-records.component';
import { BookAppointmentsComponent } from './components/dashboard/book-appointments/book-appointments.component';
import { AuthGuard } from './auth.guard';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserManagementComponent } from './admin-dashboard/user-management/user-management.component';
import { ContentManagementComponent } from './admin-dashboard/content-management/content-management.component';


const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'dashboard',
  component: DashboardComponent,
    canActivate: [AuthGuard], // Protect the dashboard route
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeComponent },
      { path: 'appointments', component: AppointmentsComponent },
      { path: 'book-appointment', component: BookAppointmentsComponent },
      { path: 'medical-records', component: MedicalRecordsComponent },
      { path: 'profile-settings', component: ProfileSettingsComponent },
      { path: 'help-support', component: HelpSupportComponent },
    ],
  },
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [AuthGuard], // Protect the admin dashboard route
    children: [
      { path: '', redirectTo: 'user-management', pathMatch: 'full' },
      { path: 'user-management', component: UserManagementComponent },
      { path: 'content-management', component: ContentManagementComponent },
    ],
  },
  
  // Wildcard Route (404 Page)
  { path: '**', redirectTo: '/login' },
];

 // Admin Dashboard Routes


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
