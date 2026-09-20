const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config(); // This must be called before we try to access process.env

// 1. Connect to MongoDB
connectDB();

// 2. Initialize Express
const app = express();

// 3. Middleware
app.use(
    cors({
        origin: process.env.FRONTEND_URL || true,
    })
);
app.use(express.json()); // Allows our server to read JSON data sent in requests

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/firs', require('./routes/firRoutes')); // <--- ADD THIS LINE

// 4. Test Route
app.get('/', (req, res) => {
    res.status(200).json({ message: "FIR Backend is Online and Secure!" });
});

// 5. Start Listening
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});