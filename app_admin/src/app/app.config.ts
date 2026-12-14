/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Configures application-wide Angular providers.
 */

import {
    ApplicationConfig,
    provideZoneChangeDetection
} from '@angular/core';

import { provideRouter } from '@angular/router';

import {
    provideHttpClient,
    withInterceptors
} from '@angular/common/http';

import { routes } from './app.routes';
import { jwtInterceptor } from './interceptors/jwt.interceptor';

export const appConfig: ApplicationConfig = {
    providers: [
        provideZoneChangeDetection({
            eventCoalescing: true
        }),

        provideRouter(routes),

        // Enable HTTP communication with JWT authentication.
        provideHttpClient(
            withInterceptors([jwtInterceptor])
        )
    ]
};
