/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Defines RESTful API routes for travel
 * packages and secures administrative operations.
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Verify JWT authentication before allowing protected requests.
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Reject requests without an authorization header.
    if (!authHeader) {
        return res.status(401).json({
            message: 'Auth Header is Required but NOT PRESENT!'
        });
    }

    // Validate the Bearer Token format.
    const parts = authHeader.split(' ');

    if (parts.length !== 2 ||
        parts[0].toLowerCase() !== 'bearer' ||
        !parts[1]) {
        return res.status(401).json({
            message: 'Invalid authorization header format'
        });
    }

    const token = parts[1];

    // Verify the token using our environment signing secret.
    jwt.verify(token, process.env.JWT_SECRET, {
        algorithms: ['HS256']
    }, (err, user) => {
        if (err) {
            return res.status(401).json({
                message: 'Invalid or expired authentication token'
            });
        }

        // Store authenticated user information.
        req.user = user;

        // Continue only after successful authentication.
        next();
    });
};

// Register a new user account.
router
    .route('/register')
    .post(authController.register);

// Authenticate an existing user.
router
    .route('/login')
    .post(authController.login);

// Public trip listing and protected trip creation.
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// Public trip details and protected update/delete operations.
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT, tripsController.tripsUpdateTrip)
    .delete(authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;
