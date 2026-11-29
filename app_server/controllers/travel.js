
/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Five: RESTful API
 * Description: Retrieves trip data from the RESTful API
 * and renders the Travel page using Handlebars.
 */

// Define the RESTful API endpoint.
const tripsEndpoint = 'http://localhost:3000/api/trips';

// Configure the HTTP GET request.
const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

// Retrieve trip information and render the Travel page.
const travel = async (req, res) => {
    // console.log('TRAVEL CONTROLLER BEGIN');

    let trips = [];
    let message = null;

    try {
        const response = await fetch(tripsEndpoint, options);

       // console.log('API response status:', response.status);

        if (!response.ok) {
            throw new Error(`API lookup error: ${response.status}`);
        }

        const json = await response.json();

        if (!Array.isArray(json)) {
            message = 'API lookup error';
        } else if (json.length === 0) {
            message = 'No trips exist in the database!';
        } else {
            trips = json;
        }

    } catch (err) {
        console.error('Error retrieving trips:', err);
        message = 'API lookup error';
    }

    res.render('travel', {
        title: 'Travlr Getaways',
        trips,
        message
    });

    // console.log('TRAVEL CONTROLLER AFTER RENDER');
};

module.exports = {
    travel
};