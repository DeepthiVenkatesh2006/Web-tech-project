const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const path = require('path');
const Vehicle = require('./vehicleModel');
// const FeedbackModel = require('./feedbackModel'); // ⚠️ IMPORTANT: Uncomment and ensure this model exists
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

const PORT = 3001;
const MONGO_URI = 'mongodb://localhost:27017/transport-dashboard';

// --- Database Seeding Data ---
const initialVehicles = [
    { id: 'BUS_701', line: 'Route A', current: 'Starting Point', nextStop: 'Stop 1', eta: '5 min', lat: 12.8450, lng: 77.6600 },
    { id: 'BUS_702', line: 'Route B', current: 'Mid-route', nextStop: 'Stop 5', eta: '12 min', lat: 12.8350, lng: 77.6750 },
    { id: 'METRO_M1', line: 'Yellow Line', current: 'Station 3', nextStop: 'Station 4', eta: '3 min', lat: 12.8400, lng: 77.6650 },
    { id: 'VAN_101', line: 'Shuttle 1', current: 'Near Gate', nextStop: 'Parking', eta: '2 min', lat: 12.8500, lng: 77.6550 }
];

// --- MongoDB Connection and Seeder ---
const connectAndSeed = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('✅ MongoDB connected...');

        const count = await Vehicle.countDocuments();
        if (count === 0) {
            await Vehicle.insertMany(initialVehicles);
            console.log(`✨ Database seeded with ${initialVehicles.length} vehicle records.`);
        } else {
            console.log(`☑️ Database already contains ${count} records. Skipping seed.`);
        }

    } catch (err) {
        console.error('❌ MongoDB connection or seeding error:', err);
        process.exit(1); 
    }
};

connectAndSeed();

// --- Real-Time Data Simulation Logic ---
const driftCoordinate = (coord) => {
    return coord + (Math.random() - 0.5) * 0.001;
};

const updateVehicleLocation = async () => {
    try {
        const vehicles = await Vehicle.find();

        for (const vehicle of vehicles) {
            const newLat = driftCoordinate(vehicle.lat);
            const newLng = driftCoordinate(vehicle.lng);

            await Vehicle.updateOne(
                { id: vehicle.id },
                { $set: { lat: newLat, lng: newLng, updatedAt: new Date() } }
            );
        }
    } catch (err) {
        console.error('❌ Error updating vehicle locations:', err);
    }
};

// Update locations every 5 seconds (more often than data emission)
setInterval(updateVehicleLocation, 5000);


// ---------------------------------------------
// --- SERVER SETUP & ROUTING ---
// ---------------------------------------------

// Serve static files from current directory
app.use(express.static('.'));
// Middleware to parse JSON body (for POST requests like /api/logout and /api/feedback)
app.use(express.json()); 

// --- 1. Routes to Serve Pages ---

// Dashboard (default route)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'client.html'));
});

// About Us Page 
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'about.html')); 
});

// Feedback Page 
app.get('/feedback', (req, res) => {
    res.sendFile(path.join(__dirname, 'feedback.html')); 
});


// ------------------------------------------------
// --- 2. NEW FEEDBACK SUBMISSION API ENDPOINT ---
// ------------------------------------------------
app.post('/api/feedback', async (req, res) => {
    const feedbackData = req.body;
    console.log('Received feedback data:', feedbackData);

    
    //⚠️ UNCOMMENT AND IMPLEMENT MONGODB SAVING HERE:
    
    try {
        const newFeedback = new FeedbackModel(feedbackData);
         await newFeedback.save();
         console.log('Feedback saved successfully to DB.');
         res.json({ success: true, message: 'Feedback saved.' });
    } catch (err) {
         console.error('Error saving feedback:', err);
         res.status(500).json({ success: false, message: 'Internal server error saving feedback.' });
        
        // TEMPORARY FALLBACK:
        console.log('⚠️ FeedbackModel not implemented. Skipping DB save.');
        res.json({ success: true, message: 'Feedback data simulated saved.' });
        return;
    }
    
    
    // TEMPORARY SUCCESS RESPONSE (Remove or replace with actual success response above)
    res.json({ success: true, message: 'Feedback data simulated saved.' });
});


// --- 3. Logout API Endpoint ---
app.post('/api/logout', (req, res) => {
    console.log('User attempted logout and session destruction.');
    
    // This simulates the action; real authentication logic goes here.
    res.json({ success: true, redirect: '/' }); 
});


// --- Socket.IO connections ---
io.on('connection', (socket) => {
    console.log('🔌 Client connected');
});

// Emit vehicle data every 10 seconds
const emitVehicleData = async () => {
    try {
        const vehicles = await Vehicle.find();
        console.log(`[Socket.IO] Emitting ${vehicles.length} records`);
        io.emit('vehicleData', vehicles);
    } catch (err) {
        console.error('❌ Error fetching vehicle data for emission:', err);
    }
};

setInterval(emitVehicleData, 10000);

// Start server
server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});