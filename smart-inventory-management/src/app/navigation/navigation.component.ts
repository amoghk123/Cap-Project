import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service/auth.service.component';
 // Import your AuthService

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.css']
})
export class NavigationComponent implements OnInit {

  constructor(private authService: AuthService) { }

  ngOnInit(): void {
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn(); // Implement isLoggedIn() in your AuthService
  }

  logout(): void {
    this.authService.logout(); // Implement logout() in your AuthService
  }
}
