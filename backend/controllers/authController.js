// backend/controllers/authController.js
const User = require('../models/user'); // Import our User blueprint
const bcrypt = require('bcryptjs');     // Import the password hasher
const jwt = require('jsonwebtoken');
// @desc    Register a new user
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
    try {
        // 1. Grab the data the user typed into the frontend form
        const { name, email, password, role } = req.body;

        // 2. Make sure they didn't leave any fields blank
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Please enter all required fields' });
        }

        // 3. Check if a user with this email already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists with this email' });
        }

        // 4. THE VAULT: Hash the password
        // We generate "salt" (random characters) and mix it with the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 5. Create the user in the database with the scrambled password
        const user = await User.create({
            name,
            email,
            password: hashedPassword, 
            role
        });

        // 6. Send a success message back to the frontend
        if (user) {
            res.status(201).json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                message: "User registered successfully!"
            });
        } else {
            res.status(400).json({ message: 'Invalid user data received' });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};

// Generate a JWT Token
const generateToken = (id) => {
    // We embed the user's database ID inside the token payload.
    // We sign it with your JWT_SECRET from the .env file.
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // The wristband is valid for 30 days
    });
};

// @desc    Authenticate a user & get token
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Find the user by their email
        const user = await User.findOne({ email });

        // 2. Verify the password
        // bcrypt.compare takes the plain text password they just typed in,
        // hashes it, and compares it to the saved hash in the database.
        if (user && (await bcrypt.compare(password, user.password))) {
            
            // 3. If it matches, let them in and hand them a JWT wristband
            res.json({
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id) // <--- Generating the wristband!
            });
            
        } else {
            // 4. If the email doesn't exist OR the password doesn't match
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

// Export the function so we can use it in our routes later
module.exports = {
    registerUser,
    loginUser
};