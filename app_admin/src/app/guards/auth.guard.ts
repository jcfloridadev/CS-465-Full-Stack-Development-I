/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Prevents unauthenticated users from accessing
 * administrative Angular routes.
 */

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

export const authGuard: CanActivateFn = () => {

    const authenticationService = inject(AuthenticationService);
    const router = inject(Router);

    // Allow authenticated users to access administrative pages.
    if (authenticationService.isLoggedIn()) {
        return true;
    }

    // Redirect unauthenticated users to the login page.
    return router.createUrlTree(['/login']);
};
