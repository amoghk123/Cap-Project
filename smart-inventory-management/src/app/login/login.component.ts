import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  formSubmitted: boolean = false;
  invalidCredentials: boolean = false;

  constructor(private router: Router) {}

  login(form: NgForm) {
    this.formSubmitted = true;
    if (form.valid) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find((u: any) => u.username === this.username && u.password === this.password);
      if (user) {
        // Redirect to dashboard
        this.router.navigate(['/dashboard']);

        // Redirect to user management (optional)
      } else {
        this.invalidCredentials = true;
      }
    }
  }
}
