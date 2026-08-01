require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const dataRoutes = require('./routes/dataRoutes');

/**
 * server.js
 * ------------------------------------------------------------------
 * PURPOSE
 * The application's entry point. Sets up Express, global middleware
 * (CORS, JSON body parsing), mounts the route modules under /api,
 * and starts listening.
 *
 * CORS is configured to only allow the known frontend origin
 * (CLIENT_ORIGIN from .env) rather than "*", since we're sending
 * Authorization headers - a reasonable default even in a demo app.
 */
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'JWT + RBAC demo API is running.' });
});

app.use('/api', authRoutes); // POST /api/login
app.use('/api', dataRoutes); // GET /api/profile, /api/admin, /api/editor, /api/viewer

// Fallback 404 handler for unknown API routes.
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
