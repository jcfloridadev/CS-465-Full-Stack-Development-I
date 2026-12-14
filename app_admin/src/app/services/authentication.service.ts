/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Manages user authentication and JWT storage.
 */

import { Injectable, Inject } from '@angular/core';
import { Observable, tap } from 'rxjs';

import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripDataService } from './trip-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(
    @Inject(BROWSER_STORAGE) private storage: Storage,
    private tripDataService: TripDataService
  ) { }

  // Retrieve the stored authentication token.
  public getToken(): string {
    return this.storage.getItem('travlr-token') || '';
  }

  // Save the authentication token in browser storage.
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
  }

  // Remove the authentication token when logging out.
  public logout(): void {
    this.storage.removeItem('travlr-token');
  }

  // Register a new user and store the returned JWT.
  public register(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, password).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  // Log in an existing user and store the returned JWT.
  public login(user: User, password: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, password).pipe(
      tap(response => this.saveToken(response.token))
    );
  }

  // Decode the JWT payload for client-side user information.
  private decodeToken(): any {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const parts = token.split('.');

      if (parts.length !== 3) {
        return null;
      }

      const base64 = parts[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const bytes = Uint8Array.from(
        atob(base64),
        character => character.charCodeAt(0)
      );

      return JSON.parse(new TextDecoder().decode(bytes));

    } catch {
      return null;
    }
  }

  // Determine whether the stored token has expired.
  public isLoggedIn(): boolean {
    const payload = this.decodeToken();

    if (!payload || typeof payload.exp !== 'number') {
      return false;
    }

    return payload.exp > Date.now() / 1000;
  }

  // Retrieve the currently authenticated user's information.
  public getCurrentUser(): User {
    const user = new User();

    if (this.isLoggedIn()) {
      const payload = this.decodeToken();

      user.email = payload.email;
      user.name = payload.name;
    }

    return user;
  }
}
