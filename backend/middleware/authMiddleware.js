// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {
    let token;

    // 1. Check if the request has an authorization header and if it starts with "Bearer"
    // (It is an industry standard to send tokens in the format: "Bearer <token>")
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 2. Extract the token from the header string
            // split(' ')[1] turns "Bearer eyJhb..." into an array and grabs just the token part
            token = req.headers.authorization.split(' ')[1];

            // 3. Verify the token using your secret key from the .env file
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 4. Find the user in the database using the ID embedded in the token
            // We use .select('-password') so we don't accidentally attach the hashed password to the request
            req.user = await User.findById(decoded.id).select('-password');

            // 5. The token is valid! Call next() to let the request proceed to the next function
            next();
        } catch (error) {
            console.error(error);
            // If the token is expired or manipulated, block the request
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    // If no token was sent at all, block the request
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

module.exports = { protect };