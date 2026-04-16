const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const bookRoutes = require('./routes/books');
const ratingRoutes = require('./routes/ratings');
const reviewRoutes = require('./routes/reviews');
const favoriteRoutes = require('./routes/favorites');
const emailRoutes = require('./routes/emails');
const adminRoutes = require('./routes/admin');
const { initializeDatabase } = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Initialize Database
initializeDatabase();

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/emails', emailRoutes);
app.use('/api/admin', adminRoutes);

// Health Check
app.get('/api/health', (req, res) => {
    res.json({ status: 'BookHub Backend is running' });
});

// Error Handler
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`BookHub Backend running on http://localhost:${PORT}`);
    console.log('API Documentation:');
    console.log('  Books: GET/POST /api/books');
    console.log('  Ratings: GET/POST /api/ratings');
    console.log('  Reviews: GET/POST /api/reviews');
    console.log('  Favorites: GET/POST /api/favorites');
    console.log('  Emails: POST /api/emails');
});
