// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();

// Import the brain (the logic we just wrote)
const { registerUser, loginUser } = require('../controllers/authController');

// When a POST request hits '/register', send it to the registerUser function
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;