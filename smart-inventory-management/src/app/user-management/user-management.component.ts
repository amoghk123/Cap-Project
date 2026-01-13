import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  loggedInUser: string = ''; // Initialize with an empty string
  loginTime: Date | null = null; // Initialize with null or set a default Date

  constructor() { }

  ngOnInit(): void {
    // Retrieve logged in user and login time from localStorage or AuthService
    const storedUser = localStorage.getItem('loggedInUser');
    if (storedUser) {
      this.loggedInUser = storedUser;
    }

    const storedLoginTime = localStorage.getItem('loginTime');
    if (storedLoginTime) {
      this.loginTime = new Date(storedLoginTime);
    }
  }
}
