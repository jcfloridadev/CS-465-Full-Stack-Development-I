/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Five: RESTful API
 * Description: Retrieves trip information from MongoDB.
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

// Export the controller functions.
module.exports = {
    tripsList,
    tripsFindByCode
};
