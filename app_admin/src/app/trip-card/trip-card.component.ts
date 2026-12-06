/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Reusable component for displaying individual
 * trip cards and handling trip editing and deletion.
 */

import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrl: './trip-card.component.css'
})
export class TripCardComponent implements OnInit {

  // Receive individual trip data from the parent component.
  @Input() trip: any;

  // Notify the parent component when a trip is deleted.
  @Output() tripDeleted = new EventEmitter<void>();

  // Inject the Angular Router and Trip Data Service.
  constructor(
    private router: Router,
    private tripDataService: TripDataService
  ) { }

  // Initialize the trip card component.
  ngOnInit(): void { }

  // Navigate to the Edit Trip page using the selected trip code.
  public editTrip(): void {
    this.router.navigate(['edit-trip', this.trip.code]);
  }

  // Confirm and delete the selected travel package.
  public deleteTrip(): void {

    if (!confirm(`Are you sure you want to delete ${this.trip.name}?`)) {
        return;
    }

    this.tripDataService.deleteTrip(this.trip.code).subscribe({
        next: (data) => {
            console.log('Trip successfully deleted:', data);

            // Notify the parent component to refresh the listing.
            this.tripDeleted.emit();
        },
        error: (error) => {
            console.error('Error deleting trip:', error);
            alert('Unable to delete the trip.');
        }
      });
    }

}
