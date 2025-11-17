import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from './components/header/header.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { HomeComponent } from './components/dashboard/home/home.component';
import { AppointmentsComponent } from './components/dashboard/appointments/appointments.component';
import { BookAppointmentsComponent } from './components/dashboard/book-appointments/book-appointments.component';
import { MedicalRecordsComponent } from './components/dashboard/medical-records/medical-records.component';
import { ProfileSettingsComponent } from './components/dashboard/profile-settings/profile-settings.component';
import { HelpSupportComponent } from './components/dashboard/help-support/help-support.component';
import { ReschduleModalComponent } from './components/dialogue/reschdule-modal/reschdule-modal.component';
import { MatDialogModule } from '@angular/material/dialog';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { MatStepperModule } from '@angular/material/stepper'
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatTabsModule } from '@angular/material/tabs';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatBadgeModule } from '@angular/material/badge';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { UserManagementComponent } from './admin-dashboard/user-management/user-management.component';
import { ContentManagementComponent } from './admin-dashboard/content-management/content-management.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    HeaderComponent,
    DashboardComponent,
    HomeComponent,
    AppointmentsComponent,
    BookAppointmentsComponent,
    MedicalRecordsComponent,
    ProfileSettingsComponent,
    HelpSupportComponent,
    ReschduleModalComponent,
    AdminDashboardComponent,
    UserManagementComponent,
    ContentManagementComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    BrowserAnimationsModule,
    CommonModule,
    MatStepperModule,
    MatIconModule,
    MatTabsModule,
    MatRadioModule,
    MatListModule,

    ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
