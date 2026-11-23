const { mongoose, connect } = require('./db');
const Trip = require('./travlr');
const fs = require('fs');
const path = require('path');

// Find the trip data file
const dataPath = path.join(
    __dirname,
    '../../data/trips.json'
);

// Load sample trips into MongoDB
async function seedDB() {
    try {
        const trips = JSON.parse(
            fs.readFileSync(dataPath, 'utf8')
        );

        // Make sure we have the expected records
        if (!Array.isArray(trips) || trips.length !== 3) {
            throw new Error('Expected exactly three trips.');
        }

        // Validate each trip before changing the database
        for (const trip of trips) {
            await new Trip(trip).validate();
        }

        // Connect to MongoDB
        await connect();

        // Clear existing sample trips
        await Trip.deleteMany({});

        // Insert the three updated trips
        const inserted = await Trip.insertMany(trips);

        console.log(
            `SUCCESS: ${inserted.length} trips loaded into MongoDB!`
        );

    } catch (err) {
        console.error('Database seeding failed:', err);
        process.exitCode = 1;

    } finally {
        // Close the connection
        await mongoose.disconnect();
    }
}

seedDB();