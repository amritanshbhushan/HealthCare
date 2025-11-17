import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    this.toggleSidenav()
  }

  isSidenavOpen = false; // State to track sidenav visibility

  toggleSidenav() {
    this.isSidenavOpen = !this.isSidenavOpen; // Toggle the state
  }

}
