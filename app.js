/*
 * Developer: Justin Carlo Florida
 * Course: CS-465 Full Stack Development I
 * Module Seven: Security and Authentication
 * Description: Main Express application configuration.
 */

// Load environment variables for JWT authentication.
require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const passport = require('passport');
const database = require('./app_api/models/db');

// Load the Passport Local Strategy configuration.
require('./app_api/config/passport');

const app = express();
const PORT = 3000;

// Parse incoming JSON and URL-encoded form data.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Passport authentication.
app.use(passport.initialize());

// Import MVC routes.
const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');

// Import RESTful API routes.
const apiRouter = require('./app_api/routes/index');

// Connect to MongoDB and handle any connection errors.
database.connect().catch((err) => {
    console.error('Unable to connect to MongoDB:', err);
});

// Configure the Handlebars view engine.
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Register reusable Handlebars header and footer partials.
hbs.registerPartials(
    path.join(__dirname, 'app_server', 'views', 'partials')
);

// Continue serving static assets from the public folder.
app.use(express.static(path.join(__dirname, 'public')));

// Register the MVC routes.
app.use('/', indexRouter);
app.use('/travel', travelRouter);

// Allow the Angular administration SPA to access the REST API.
app.use('/api', (req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

    // Respond to browser preflight requests.
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }

    next();
});

// Register the RESTful API routes.
app.use('/api', apiRouter);

// Handle unauthorized authentication errors.
app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: err.message
        });
    }

    next(err);
});

// Start the Express web server.
app.listen(PORT, () => {
    console.log(`Travlr website running at http://localhost:${PORT}`);
});
