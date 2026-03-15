const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Reaching out to the cloud takes time, so we use 'await'
        // process.env pulls the URI directly from your hidden .env file
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected successfully: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Database Connection Error: ${error.message}`);
        // If the database fails to connect, the app cannot function, so we kill the server process
        process.exit(1); 
    }
};

module.exports = connectDB;