const mongoose = require('mongoose');
const Vehicle = require('./vehicleModel'); // adjust path if needed

const MONGO_URI = 'mongodb://localhost:27017/transport-dashboard';

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    const vehicles = [
      // 🚍 Electronic City buses
      {
        id: 'bus_EC_01',
        line: 'EC-Express',
        current: 'Electronic City Phase 1',
        nextStop: 'Infosys Campus',
        eta: '5 min',
        lat: 12.8452,
        lng: 77.6600,
        updatedAt: new Date()
      },
      {
        id: 'bus_EC_02',
        line: 'TechPark Shuttle',
        current: 'Wipro Gate',
        nextStop: 'Electronic City Metro',
        eta: '8 min',
        lat: 12.8389,
        lng: 77.6712,
        updatedAt: new Date()
      },
      {
        id: 'bus_EC_03',
        line: 'Outer Ring Connector',
        current: 'Velankani Tech Park',
        nextStop: 'Hosur Road Junction',
        eta: '12 min',
        lat: 12.8500,
        lng: 77.6550,
        updatedAt: new Date()
      },

      // 🚇 Yellow Line Metro
      {
        id: 'metro_YL_01',
        line: 'Yellow Line',
        current: 'Electronic City Metro Station',
        nextStop: 'Bommasandra',
        eta: '3 min',
        lat: 12.8380,
        lng: 77.6715,
        updatedAt: new Date()
      },
      {
        id: 'metro_YL_02',
        line: 'Yellow Line',
        current: 'Hosur Road Metro',
        nextStop: 'Silk Board',
        eta: '6 min',
        lat: 12.8455,
        lng: 77.6605,
        updatedAt: new Date()
      },

      // 🚌 Vajra BMTC Buses
      {
        id: 'vajra_01',
        line: 'Vajra V356C',
        current: 'Infosys Gate',
        nextStop: 'Silk Board',
        eta: '10 min',
        lat: 12.8460,
        lng: 77.6590,
        updatedAt: new Date()
      },
      {
        id: 'vajra_02',
        line: 'Vajra V505',
        current: 'Wipro Campus',
        nextStop: 'BTM Layout',
        eta: '15 min',
        lat: 12.8395,
        lng: 77.6700,
        updatedAt: new Date()
      }
    ];

    await Vehicle.deleteMany({});
    await Vehicle.insertMany(vehicles);
    console.log('✅ Dummy vehicle data inserted!');
    process.exit();
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
};

seedData();