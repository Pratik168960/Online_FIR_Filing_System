// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true // This ensures no two accounts can use the same email
    },
    password: {
        type: String,
        required: [true, 'Please add a password']
    },
    role: {
        type: String,
        enum: ['citizen', 'police', 'admin'], // The user MUST be one of these three roles
        default: 'citizen' // If no role is specified, they default to a regular citizen
    }
}, {
    timestamps: true // Automatically adds 'createdAt' and 'updatedAt' timestamps to every user
});

module.exports = mongoose.model('User', userSchema);