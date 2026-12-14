/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Defines navigation routes for the
 * Travlr administration application.
 */

import { Routes } from '@angular/router';

import { AddTripComponent } from './add-trip/add-trip.component';
import { EditTripComponent } from './edit-trip/edit-trip.component';
import { TripListingComponent } from './trip-listing/trip-listing.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './guards/auth.guard';

// Define the application routes.
export const routes: Routes = [

    // Public administrator login page.
    {
        path: 'login',
        component: LoginComponent
    },

    // Protected Add Trip page.
    {
        path: 'add-trip',
        component: AddTripComponent,
        canActivate: [authGuard]
    },

    // Protected Edit Trip page.
    {
        path: 'edit-trip/:tripCode',
        component: EditTripComponent,
        canActivate: [authGuard]
    },

    // Display the trip listing as the default page.
    {
        path: '',
        component: TripListingComponent,
        pathMatch: 'full'
    }

];
