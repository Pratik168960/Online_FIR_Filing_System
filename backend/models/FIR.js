// models/FIR.js
const mongoose = require('mongoose');

const firSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title for the FIR']
    },
    description: {
        type: String,
        required: [true, 'Please provide a detailed description of the incident']
    },
    status: {
        type: String,
        enum: ['pending', 'investigating', 'closed'],
        default: 'pending' // Every new FIR starts as pending
    },
    // The "Relational" aspect: Tying the FIR to the User who created it
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User' // This references the User model we just created
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('FIR', firSchema);