// src/app/register/register.component.ts

import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  formSubmitted: boolean = false;
  passwordMismatch: boolean = false;

  constructor(private router: Router) {}

  register(form: NgForm) {
    this.formSubmitted = true;
    this.passwordMismatch = this.password !== this.confirmPassword;
    if (form.valid && !this.passwordMismatch) {
      // Store user in local storage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      users.push({ username: this.username, email: this.email, password: this.password });
      localStorage.setItem('users', JSON.stringify(users));
      // Redirect to login page
      this.router.navigate(['/login']);
    }
  }
}
