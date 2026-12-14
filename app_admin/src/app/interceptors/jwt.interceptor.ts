/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Attaches JWT authentication tokens to
 * protected administrative API requests.
 */

import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { BROWSER_STORAGE } from '../storage';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {

    const storage = inject(BROWSER_STORAGE);
    const token = storage.getItem('travlr-token');

    // Identify protected Travlr API requests.
    const isTripRequest =
        req.url === 'http://localhost:3000/api/trips' ||
        req.url.startsWith('http://localhost:3000/api/trips/');

    const isProtectedMethod =
        ['POST', 'PUT', 'DELETE'].includes(req.method);

    // Attach the JWT to administrative trip requests.
    if (token && isTripRequest && isProtectedMethod) {

        const authenticatedRequest = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });

        return next(authenticatedRequest);
    }

    // Allow other requests to continue normally.
    return next(req);
};
