
const mongoose = require('mongoose');

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

const db = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri || uri.includes('<db_password>')) {
      throw new Error('MONGO_URI is missing or still contains the placeholder <db_password>. Replace it with your real MongoDB Atlas password.');
    }
    await mongoose.connect(uri, clientOptions);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message || error);
    throw error;
  }
};

module.exports = db;
