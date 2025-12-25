// MongoDB Connection Test
require('dotenv').config();
const mongoose = require('mongoose');

const testConnection = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    console.log('Testing URI:', uri.replace(/:[^:/@]+@/, ':****@'));
    
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    
    console.log('✅ Connection successful!');
    console.log('Database:', conn.connection.db.name);
    console.log('Host:', conn.connection.host);
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.error('\nPossible issues:');
    console.error('1. Wrong password');
    console.error('2. IP not whitelisted in MongoDB Atlas');
    console.error('3. Database user doesn\'t exist');
    console.error('4. Cluster not running');
    process.exit(1);
  }
};

testConnection();
