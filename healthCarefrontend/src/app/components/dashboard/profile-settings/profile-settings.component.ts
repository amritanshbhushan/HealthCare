import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.component.html',
  styleUrls: ['./profile-settings.component.scss']
})
export class ProfileSettingsComponent implements OnInit {

  user: any = {};
  isEditing: boolean = false;
  isChangingPassword: boolean = false;

  passwordData = {
    previousPassword: '',
    newPassword: '',
    confirmPassword: ''
  };

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile() {
    this.user = JSON.parse(localStorage.getItem('user'));
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
  }

  saveProfile() {
    this.userService.updateUserProfile(this.user).subscribe((response) => {
      if (response) {
        localStorage.setItem('user', JSON.stringify(response));
        this.isEditing = false;
        alert('Profile updated successfully!');
      }
    }, (error) => {
      console.error('Error updating profile:', error);
    });
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }

  togglePasswordChange() {
    this.isChangingPassword = !this.isChangingPassword;
    this.passwordData = { previousPassword: '', newPassword: '', confirmPassword: '' }; // Reset password fields
  }

  savePassword() {
    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
      alert('New Password and Confirm Password do not match!');
      return;
    }
    console.log('Password changed:', this.passwordData);
    this.isChangingPassword = false;
    // Implement password save logic (e.g., API call)
  }
}