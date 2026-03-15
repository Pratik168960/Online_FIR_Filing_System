// backend/controllers/firController.js
const FIR = require('../models/FIR');

// @desc    Create a new FIR
// @route   POST /api/firs
// @access  Private (Requires Token)
const createFIR = async (req, res) => {
    try {
        const { title, description } = req.body;

        // Validation
        if (!title || !description) {
            return res.status(400).json({ message: 'Please provide a title and description' });
        }

        // Create the FIR and link it to the user who filed it
        const fir = await FIR.create({
            title: title,
            description: description,
            user: req.user.id // <-- The Bouncer (middleware) provides this!
        });

        res.status(201).json(fir);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while creating FIR' });
    }
};

// @desc    Get FIRs for the logged-in user
// @route   GET /api/firs
// @access  Private (Requires Token)
const getMyFIRs = async (req, res) => {
    try {
        // Find all FIRs where the 'user' field matches the logged-in user's ID
        const firs = await FIR.find({ user: req.user.id });
        res.status(200).json(firs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching FIRs' });
    }
};

module.exports = {
    createFIR,
    getMyFIRs
};