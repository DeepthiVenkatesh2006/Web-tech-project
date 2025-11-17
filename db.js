const mongoose = require('mongoose');
const Vehicle = require('./vehicleModel');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log('MongoDB connection successful for seeding.');
        // Define dummy data
        const seedData = [
            { line: "Purple Line", current: "Electronic City Phase 1", nextStop: "Hosur Road", eta: "3 min" },
            { line: "Green Line", current: "Infosys Campus", nextStop: "Wipro Gate", eta: "5 min" },
            { line: "Purple Line", current: "Neeladri Road", nextStop: "Tech Mahindra", eta: "2 min" },
            { line: "Green Line", current: "Velankani Tech Park", nextStop: "TCS Junction", eta: "4 min" },
            { line: "Purple Line", current: "Electronic City Phase 2", nextStop: "Hebbagodi", eta: "6 min" }
        ];

        // Clear existing data and insert new dummy data
        return Vehicle.deleteMany({})
            .then(() => Vehicle.insertMany(seedData));
    })
    .then(() => {
        console.log('Dummy data cleared and new data inserted successfully.');
    })
    .catch(err => {
        console.error('Error during database seeding:', err);
    })
    .finally(() => {
        // Disconnect after seeding is complete
        mongoose.disconnect();
        console.log('MongoDB connection closed after seeding.');
    });