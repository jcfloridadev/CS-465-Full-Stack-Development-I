/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Six: Angular Single-Page Application
 * Description: Retrieves and creates travel packages
 * in the MongoDB database.
 */

const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// Retrieve all trips from the MongoDB database.
const tripsList = async (req, res) => {
    try {
        const q = await Trip.find({}).exec();

        if (!q) {
            return res.status(404).json({
                message: 'Trips not found'
            });
        }

        return res.status(200).json(q);

    } catch (err) {
        console.error('Error retrieving trips:', err);

        return res.status(500).json({
            message: 'Error retrieving trips'
        });
    }
};

// Retrieve a specific trip using its trip code.
const tripsFindByCode = async (req, res) => {
    try {
        const q = await Trip.find({
            code: req.params.tripCode
        }).exec();

        // console.log(q);

        if (!q || q.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(q);

    } catch (err) {
        console.error('Error retrieving trip:', err);

        return res.status(500).json({
            message: 'Error retrieving trip'
        });
    }
};

// Create and save a new trip in the MongoDB database.
const tripsAddTrip = async (req, res) => {
    try {
        // Create a new trip using the submitted form data.
        const newTrip = new Trip({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });

        // Save the new trip to MongoDB.
        const q = await newTrip.save();

        // Return the successfully created trip.
        return res.status(201).json(q);

    } catch (err) {
        console.error('Error adding trip:', err);

        return res.status(400).json({
            message: 'Error adding trip'
        });
    }
};

// Update an existing trip in the MongoDB database.
const tripsUpdateTrip = async (req, res) => {
    try {

        // Find the trip by its code and update its information.
        const q = await Trip.findOneAndUpdate(
            { code: req.params.tripCode },
            {
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {
                new: true,
                runValidators: true
            }
        ).exec();

        // Return an error if the trip does not exist.
        if (!q) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        // Return the successfully updated trip.
        return res.status(200).json(q);

    } catch (err) {
        console.error('Error updating trip:', err);

        return res.status(400).json({
            message: 'Error updating trip'
        });
    }
};

/// Delete an existing trip from the MongoDB database.
const tripsDeleteTrip = async (req, res) => {
    try {

        // Find and delete the trip using its unique trip code.
        const q = await Trip.findOneAndDelete({
            code: req.params.tripCode
        }).exec();

        // Return an error if the trip does not exist.
        if (!q) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        // Confirm that the trip was successfully deleted.
        return res.status(200).json({
            message: 'Trip successfully deleted'
        });

    } catch (err) {
        console.error('Error deleting trip:', err);

        return res.status(500).json({
            message: 'Error deleting trip'
        });
    }
};

// Export the controller functions.
module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsDeleteTrip
};
