/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Defines the RESTful API routes for
 * retrieving, creating, and updating travel packages.
 */

const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');

// GET all trips or POST a new trip.
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(tripsController.tripsAddTrip);

// GET, PUT, or DELETE a specific trip using its trip code.
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(tripsController.tripsUpdateTrip)
    .delete(tripsController.tripsDeleteTrip);

module.exports = router;
