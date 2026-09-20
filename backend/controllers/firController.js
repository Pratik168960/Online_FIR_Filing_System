// backend/controllers/firController.js
const FIR = require('../models/FIR'); // Make sure this matches your exact model name
const nodemailer = require('nodemailer');

// 1. Configure the Mail Transporter globally so it's ready to go
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// @desc    Create a new FIR
// @route   POST /api/firs
// @access  Private (Requires Token)
const createFIR = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: 'Please provide a title and description' });
        }

        const fir = await FIR.create({
            title: title,
            description: description,
            user: req.user.id 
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
        const { status } = req.body;
        
        // Find and update the FIR, and grab the user's name/email for the automated message
        const updatedFir = await FIR.findByIdAndUpdate(
            req.params.id,
            { status: status },
            { returnDocument: 'after' }
        ).populate('user', 'name email');

        if (!updatedFir) {
            return res.status(404).json({ message: 'FIR not found' });
        }

        // 2. Draft and Send the Email ONLY if the update was successful
        if (updatedFir.user && updatedFir.user.email) {
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: updatedFir.user.email,
                subject: `🚨 Official Update: FIR Status Changed`,
                text: `Hello ${updatedFir.user.name},\n\nThe status of your recent FIR ("${updatedFir.title}") has been officially updated by the police department.\n\nNew Status: ${updatedFir.status.toUpperCase()}\nTracking ID: ${updatedFir._id}\n\nPlease log in to your Citizen Dashboard to download the latest PDF report.\n\nRegards,\nPolice Dispatch System`
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.error("Email failed to send: ", error);
                } else {
                    console.log("Automated Email sent to citizen: " + info.response);
                }
            });
        }

        // Send the updated FIR back to the React frontend
        res.status(200).json(updatedFir);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error while updating FIR status' });
    }
};

module.exports = {
    createFIR,
    getMyFIRs,
    getAllFIRs,
    updateFIRStatus
};