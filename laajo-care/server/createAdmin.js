import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/laajo_care';

const createDefaultAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connecting to MongoDB...');

    const adminExists = await Admin.findOne({ username: 'admin@laajo.com' });
    if (adminExists) {
      console.log('Admin user "admin@laajo.com" already exists in the database.');
    } else {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const newAdmin = new Admin({
        username: 'admin@laajo.com',
        password: hashedPassword
      });
      await newAdmin.save();
      console.log('Admin user created successfully!');
      console.log('Username: admin@laajo.com');
      console.log('Password: admin123');
    }
    mongoose.connection.close();
  } catch (error) {
    console.error('Failed to create admin user:', error);
    process.exit(1);
  }
};

createDefaultAdmin();
