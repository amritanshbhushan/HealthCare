import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from 'src/app/services/user/user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  isAdmin: boolean = false; // Default to Patient Login

  loginData = {
    email: '',
    password: '',
    role:''
    // adminEmail: '',
    // adminPassword: ''
};

isPatientOpen = false;
isAdminOpen = false;
  constructor(
    private router: Router,
    private userService: UserService) {}
  ngOnInit(): void {
    this.togglePatient()
  }

  togglePatient() {
    this.isPatientOpen = !this.isPatientOpen;
    this.isAdminOpen = false; // Close admin section if patient is opened
}

toggleAdministrator() {
    this.isAdminOpen = !this.isAdminOpen;
    this.isPatientOpen = false; // Close patient section if admin is opened
}

  onSubmit() {
    this.loginData.role = this.isAdmin ? 'admin' : 'patient';
    this.userService.login(this.loginData.email, this.loginData.password, this.loginData.role).subscribe((ele)=>{
      localStorage.setItem('user',JSON.stringify(ele))
      if(ele){
        localStorage.setItem('isLoggedIn', 'true');
        if(!this.isAdmin){
          this.router.navigate(['/dashboard']); // Set to true on successful login
        }else{
          this.router.navigate(['admin'])
        }
      }else{
        console.error('Login failed');
      }
    })
  }

  onRegister(){
    localStorage.setItem('isAdmin',String(this.isAdmin));
    this.router.navigate(['/register']);
  }
}