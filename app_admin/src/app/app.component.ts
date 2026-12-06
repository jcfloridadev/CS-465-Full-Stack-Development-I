/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Main component for the Travlr
 * administration website.
 */

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {

    // Display the administration website title.
    title = 'Travlr Getaways Admin';

}
