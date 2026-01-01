const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Build connection options
    const options = {
      serverSelectionTimeoutMS: 30000, // Increased to 30 seconds
      socketTimeoutMS: 45000,
      connectTimeoutMS: 30000, // Increased to 30 seconds
      maxPoolSize: 10,
      retryWrites: true,
      w: "majority",
      // Add these to help with connection issues
      heartbeatFrequencyMS: 10000,
      retryReads: true,
    };

    const conn = await mongoose.connect(process.env.MONGODB_URI, options);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
