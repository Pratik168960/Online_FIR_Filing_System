// backend/routes/firRoutes.js
const express = require('express');
const router = express.Router();

// Import the FIR logic
const { createFIR, getMyFIRs, getAllFIRs, updateFIRStatus } = require('../controllers/firController');

// Import the Bouncer (Middleware)
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// We put 'protect' as the second argument. 
// Express will run the Bouncer first. If it passes, it runs the Controller.
// --- CITIZEN ROUTES ---
// Only requires being logged in (protect)
router.post('/', protect, createFIR);
router.get('/', protect, getMyFIRs);

// --- POLICE & ADMIN ROUTES ---
// Requires being logged in AND having the 'police' or 'admin' role
router.get('/all', protect, authorizeRoles('police', 'admin'), getAllFIRs);
router.put('/:id', protect, authorizeRoles('police', 'admin'), updateFIRStatus);

module.exports = router;