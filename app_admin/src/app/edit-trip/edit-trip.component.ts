/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Retrieves and updates an existing
 * travel package in the Travlr database.
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

  // Store the form and submission status.
  public editForm!: FormGroup;
  submitted = false;
  message = '';
  tripCode = '';
  tripLoaded = false;

  // Inject the required Angular services.
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private tripDataService: TripDataService
  ) { }

  // Initialize the form and retrieve the selected trip.
  ngOnInit(): void {

    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    // Retrieve the trip code from the route.
    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') || '';

    if (!this.tripCode) {
      this.message = 'No trip code was provided.';
      return;
    }

    // Retrieve the selected trip from the REST API.
    this.tripDataService.getTrip(this.tripCode).subscribe({

      next: (data: Trip[]) => {

        if (data.length > 0) {

          const trip = data[0];

          // Populate the form with existing trip information.
          this.editForm.patchValue({
            code: trip.code,
            name: trip.name,
            length: trip.length,
            start: trip.start.substring(0, 10),
            resort: trip.resort,
            perPerson: trip.perPerson,
            image: trip.image,
            description: trip.description
          });

          this.tripLoaded = true;
          console.log('Trip retrieved successfully:', trip);

        } else {
          this.message = 'Trip not found.';
        }

      },

      error: (error) => {
        this.message = 'Unable to retrieve the trip.';
        console.error(this.message, error);
      }

    });

  }

  // Validate and submit the updated travel package.
  public onSubmit(): void {

    this.submitted = true;

    if (this.editForm.invalid || !this.tripLoaded) {
      return;
    }

    // Preserve the original trip code.
    const updatedTrip: Trip = {
      ...this.editForm.getRawValue(),
      code: this.tripCode
    };

    // Send the updated information to the REST API.
    this.tripDataService.updateTrip(updatedTrip).subscribe({

      next: (data) => {
        console.log('Trip successfully updated:', data);
        this.router.navigate(['']);
      },

      error: (error) => {
        this.message = 'Unable to update the trip.';
        console.error(this.message, error);
      }

    });

  }

  // Provide convenient access to form controls.
  get f() {
    return this.editForm.controls;
  }

}
