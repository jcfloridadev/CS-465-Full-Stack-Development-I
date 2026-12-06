/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Defines navigation routes for the
 * Travlr administration application.
 */

import { Routes } from '@angular/router';
import { AddTripComponent } from './add-trip/add-trip.component';
import { EditTripComponent } from './edit-trip/edit-trip.component';
import { TripListingComponent } from './trip-listing/trip-listing.component';

// Define the application routes.
export const routes: Routes = [

  // Navigate to the Add Trip component.
  { path: 'add-trip', component: AddTripComponent },

  // Navigate to the Edit Trip component using the trip code.
  { path: 'edit-trip/:tripCode', component: EditTripComponent },

  // Display the trip listing as the default page.
  { path: '', component: TripListingComponent, pathMatch: 'full' }

];
