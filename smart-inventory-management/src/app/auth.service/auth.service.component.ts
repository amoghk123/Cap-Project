import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticated: boolean = false;

  constructor() { }

  login(): void {
    // Implement your login logic, e.g., setting isAuthenticated to true
    this.isAuthenticated = true;
  }

  logout(): void {
    // Implement your logout logic, e.g., setting isAuthenticated to false
    this.isAuthenticated = false;
  }

  isLoggedIn(): boolean {
    // Implement your logic to check if user is logged in
    return this.isAuthenticated;
  }
}
