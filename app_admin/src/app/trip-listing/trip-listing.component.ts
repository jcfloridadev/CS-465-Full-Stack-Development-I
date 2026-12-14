/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Retrieves travel packages from the REST API
 * and displays them using reusable trip cards.
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { TripDataService } from '../services/trip-data.service';
import { AuthenticationService } from '../services/authentication.service';
import { Trip } from '../models/trip';
import { Router } from '@angular/router';

@Component({
    selector: 'app-trip-listing',
    standalone: true,
    imports: [CommonModule, TripCardComponent],
    templateUrl: './trip-listing.component.html',
    styleUrl: './trip-listing.component.css'
})
export class TripListingComponent implements OnInit {

    // Store travel packages retrieved from the API.
    trips: Trip[] = [];

    // Store status and error messages.
    message: string = '';

    // Inject the required services.
    constructor(
        private tripDataService: TripDataService,
        private router: Router,
        private authenticationService: AuthenticationService
    ) { }

    // Determine whether the administrator is logged in.
    public isLoggedIn(): boolean {
        return this.authenticationService.isLoggedIn();
    }

    // Retrieve trips from the Express REST API.
    public getTrips(): void {
        this.tripDataService.getTrips().subscribe({
            next: (value: Trip[]) => {
                this.trips = value;

                if (value.length > 0) {
                    this.message = 'There are ' + value.length + ' trips available.';
                } else {
                    this.message = 'No trips are available.';
                }

                console.log(this.message);
            },
            error: (error: any) => {
                this.message = 'Error retrieving trips from the API.';
                console.error(this.message, error);
            }
        });
    }

    // Navigate to the Add Trip component.
    public addTrip(): void {
        if (!this.isLoggedIn()) {
            this.router.navigate(['login']);
            return;
        }

        this.router.navigate(['add-trip']);
    }

    // Load travel packages when the component initializes.
    ngOnInit(): void {
        this.getTrips();
    }
}
