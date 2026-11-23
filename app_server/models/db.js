const mongoose = require('mongoose');

// Define where MongoDB is running
const host = process.env.DB_HOST || '127.0.0.1';
const dbURI = `mongodb://${host}:27017/travlr`;

// Monitor database connection events
mongoose.connection.on('connected', () => {
    console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
    console.error('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

// Connect to the database
const connect = async () => {
    await mongoose.connect(dbURI);
};

// Close the database connection safely
const gracefulShutdown = async (message) => {
    try {
        await mongoose.disconnect();
        console.log(`Mongoose disconnected through ${message}`);
    } catch (err) {
        console.error('Shutdown error:', err);
    }
};

// Handle application termination
process.once('SIGINT', async () => {
    await gracefulShutdown('app termination');
    process.exit(0);
});

process.once('SIGTERM', async () => {
    await gracefulShutdown('app shutdown');
    process.exit(0);
});

// Load the Travlr schema
require('./travlr');

// Export Mongoose and the connection function
module.exports = { mongoose, connect };