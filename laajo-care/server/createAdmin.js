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

    // Delete old admin@laajo.com if exists to clean up
    await Admin.deleteOne({ username: 'admin@laajo.com' });

    const adminExists = await Admin.findOne({ username: 'admin' });
    const hashedPassword = await bcrypt.hash('admin', 10);
    
    if (adminExists) {
      adminExists.password = hashedPassword;
      adminExists.phoneNumber = '9876543210';
      await adminExists.save();
      console.log('Admin user "admin" already exists. Password has been reset to "admin" and phone number to "9876543210".');
    } else {
      const newAdmin = new Admin({
        username: 'admin',
        password: hashedPassword,
        phoneNumber: '9876543210'
      });
      await newAdmin.save();
      console.log('Admin user created successfully!');
      console.log('Username: admin');
      console.log('Password: admin');
      console.log('Registered Phone: 9876543210');
    }
    mongoose.connection.close();
  } catch (error) {
    console.error('Failed to create admin user:', error);
    process.exit(1);
  }
};

createDefaultAdmin();
