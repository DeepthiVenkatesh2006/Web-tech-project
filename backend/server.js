// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
// require('dotenv').config(); // optional if you use .env

const authRoutes = require('./routes/auth');
const faqsRoutes = require('./routes/faqs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (use local or set MONGO_URI in env)
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/movesmart';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes); // auth routes
app.use('/', faqsRoutes);         // serves GET /faqs and POST /faqs

// Dev-only: list users (no password)
app.get('/api/users', async (req, res) => {
  try {
    const User = require('./models/User');
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
