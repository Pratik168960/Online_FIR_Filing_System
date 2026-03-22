// backend/controllers/firController.js
const FIR = require('../models/FIR');
const nodemailer = require('nodemailer');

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

// @desc    Get ALL FIRs in the system
// @route   GET /api/firs/all
// @access  Private (Police/Admin only)
const getAllFIRs = async (req, res) => {
    try {
        // Find every FIR, and also fetch the name and email of the user who filed it!
        const firs = await FIR.find({}).populate('user', 'name email');
        res.status(200).json(firs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while fetching all FIRs' });
    }
};

// @desc    Update FIR status (e.g., from 'pending' to 'investigating')
// @route   PUT /api/firs/:id
// @access  Private (Police/Admin only)
const updateFIRStatus = async (req, res) => {
    try {
        const firId = req.params.id;
        const { status } = req.body;

        // Find the FIR by the ID passed in the URL and update its status
        const updatedFIR = await FIR.findByIdAndUpdate(
            firId, 
            { status: status }, 
            { new: true } // This tells Mongoose to return the newly updated document
        );

        if (!updatedFIR) {
            return res.status(404).json({ message: 'FIR not found' });
        }

        res.status(200).json(updatedFIR);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while updating FIR' });
    }
};


module.exports = {
    createFIR,
    getMyFIRs,
    getAllFIRs,
    updateFIRStatus
};