/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Provides a form for adding new
 * travel packages to the Travlr database.
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    FormBuilder,
    FormGroup,
    Validators,
    ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
    selector: 'app-add-trip',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './add-trip.component.html',
    styleUrl: './add-trip.component.css'
})
export class AddTripComponent implements OnInit {

    // Store the form and submission status.
    public addForm!: FormGroup;
    submitted = false;
    message = '';

    // Inject the required Angular services.
    constructor(
        private formBuilder: FormBuilder,
        private router: Router,
        private tripDataService: TripDataService
    ) { }

    // Initialize the form with required fields.
    ngOnInit(): void {
        this.addForm = this.formBuilder.group({
            code: ['', Validators.required],
            name: ['', Validators.required],
            length: ['', Validators.required],
            start: ['', Validators.required],
            resort: ['', Validators.required],
            perPerson: ['', Validators.required],
            image: ['', Validators.required],
            description: ['', Validators.required]
        });
    }

    // Validate and submit the new trip.
    public onSubmit(): void {
        this.submitted = true;

        if (this.addForm.invalid) {
            return;
        }

        this.tripDataService.addTrip(this.addForm.value)
            .subscribe({
                next: (data) => {
                    console.log('Trip successfully added:', data);
                    this.router.navigate(['']);
                },
                error: (error) => {
                    this.message = 'Unable to add the trip.';
                    console.error(this.message, error);
                }
            });
    }

    // Provide convenient access to form controls.
    get f() {
        return this.addForm.controls;
    }

}
