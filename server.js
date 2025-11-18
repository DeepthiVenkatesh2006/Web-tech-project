import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock database of routes
const routeDatabase = {
    'Majestic → MG Road': [
        {
            name: 'Metro Green Line',
            duration: '15 mins',
            fare: 25,
            type: 'Metro'
        },
        {
            name: 'Bus Route 101',
            duration: '25 mins',
            fare: 15,
            type: 'Bus'
        }
    ],
    'Indiranagar → Whitefield': [
        {
            name: 'Metro Purple Line',
            duration: '35 mins',
            fare: 45,
            type: 'Metro'
        },
        {
            name: 'Bus Route 500',
            duration: '50 mins',
            fare: 30,
            type: 'Bus'
        }
    ],
    'Jayanagar → Silk Board': [
        {
            name: 'Bus Route 600',
            duration: '40 mins',
            fare: 20,
            type: 'Bus'
        }
    ]
};

// API Routes
app.post('/api/routes', (req, res) => {
    try {
        const { startPoint, destination } = req.body;

        if (!startPoint || !destination) {
            return res.status(400).json({
                error: 'Both startPoint and destination are required'
            });
        }

        const searchKey = `${startPoint} → ${destination}`;
        let routes = routeDatabase[searchKey] || [];

        // If no exact match, generate mock routes
        if (routes.length === 0) {
            routes = [
                {
                    name: `Bus Route ${Math.floor(Math.random() * 900) + 100}`,
                    duration: `${Math.floor(Math.random() * 30) + 15} mins`,
                    fare: Math.floor(Math.random() * 50) + 10,
                    type: 'Bus'
                }
            ];
        }

        res.json({
            success: true,
            startPoint,
            destination,
            routes: routes
        });

    } catch (error) {
        console.error('Error in routes endpoint:', error);
        res.status(500).json({
            error: 'Internal server error'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        service: 'MoveSmart Backend',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 MoveSmart server running on http://localhost:${PORT}`);
});