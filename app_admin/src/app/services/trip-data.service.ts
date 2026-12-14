/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Handles HTTP requests between Angular
 * and the Express REST API.
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';

@Injectable({
  providedIn: 'root'
})
export class TripDataService {

  // Inject the Angular HTTP client.
  constructor(private http: HttpClient) { }

  // Define the Express REST API endpoints.
  private apiBaseUrl = 'http://localhost:3000/api';
  private url = `${this.apiBaseUrl}/trips`;

  // Retrieve all travel packages from the API.
  public getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.url);
  }

  // Send a new travel package to the REST API.
  public addTrip(formData: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.url, formData);
  }

  // Retrieve a specific trip using its trip code.
  public getTrip(tripCode: string): Observable<Trip[]> {
    return this.http.get<Trip[]>(
      `${this.url}/${tripCode}`
    );
  }

  // Update an existing travel package in the database.
  public updateTrip(formData: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.url}/${formData.code}`, formData
    );
  }

  // Delete an existing travel package from the database.
  public deleteTrip(tripCode: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.url}/${tripCode}`
    );
  }

  // Register a new user through the authentication API.
  public register(user: User, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiBaseUrl}/register`,
      {
        name: user.name,
        email: user.email,
        password: password
      }
    );
  }

  // Authenticate an existing user through the login API.
  public login(user: User, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${this.apiBaseUrl}/login`,
      {
        email: user.email,
        password: password
      }
    );
  }
}
