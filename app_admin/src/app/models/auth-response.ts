// Represent the JWT returned by the authentication API.
export class AuthResponse {
    token: string;

    constructor() {
        this.token = '';
    }
}