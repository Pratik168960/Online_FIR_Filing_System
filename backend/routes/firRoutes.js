// backend/routes/firRoutes.js
const express = require('express');
const router = express.Router();

// Import the FIR logic
const { createFIR, getMyFIRs } = require('../controllers/firController');

// Import the Bouncer (Middleware)
const { protect } = require('../middleware/authMiddleware');

// We put 'protect' as the second argument. 
// Express will run the Bouncer first. If it passes, it runs the Controller.
router.post('/', protect, createFIR);
router.get('/', protect, getMyFIRs);

module.exports = router;