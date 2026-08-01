const express = require('express');
const { login } = require('../controllers/authController');

/**
 * routes/authRoutes.js
 * ------------------------------------------------------------------
 * PURPOSE
 * Defines the public authentication endpoint. This route is
 * intentionally NOT protected by verifyToken - a user doesn't have a
 * token yet when they're trying to log in.
 */
const router = express.Router();

// POST /api/login
router.post('/login', login);

module.exports = router;
