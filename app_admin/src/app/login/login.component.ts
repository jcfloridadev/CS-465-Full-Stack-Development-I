/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Handles administrator login and authentication.
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { User } from '../models/user';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  public user: User = new User();
  public password: string = '';
  public formError: string = '';

  constructor(
    private authenticationService: AuthenticationService,
    private router: Router
  ) { }

  // Validate credentials and submit the login request.
  public onLoginSubmit(): void {
    this.formError = '';

    if (!this.user.email || !this.password) {
      this.formError = 'All fields are required';
      return;
    }

    this.authenticationService.login(
      this.user,
      this.password
    ).subscribe({
      next: () => {
        this.password = '';
        this.router.navigateByUrl('/');
      },
      error: (error) => {
        this.formError =
          error.error?.message || 'Unable to log in.';
      }
    });
  }
}
