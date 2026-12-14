/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Displays navigation and authentication controls.
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) { }

  // Determine whether the administrator is logged in.
  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }

  // Retrieve the administrator's name.
  public getUsername(): string {
    return this.authenticationService.getCurrentUser().name;
  }

  // Remove the authentication token and return to the trip listing.
  public logout(): void {
    this.authenticationService.logout();
    this.router.navigateByUrl('/');
  }
}
