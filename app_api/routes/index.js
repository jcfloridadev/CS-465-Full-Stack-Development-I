/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Five: RESTful API
 * Description: Defines the RESTful API routes.
 */

const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// GET endpoint to retrieve all trips.
router
    .route('/trips')
    .get(tripsController.tripsList);

// GET endpoint to retrieve a specific trip.
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode);

module.exports = router;
