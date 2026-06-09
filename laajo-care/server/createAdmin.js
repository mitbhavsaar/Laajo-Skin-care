import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from './models/Admin.js';

export const ensureDefaultAdmin = async () => {
  try {
    // Delete old admin@laajo.com if exists to clean up
    await Admin.deleteOne({ username: 'admin@laajo.com' });

    const adminExists = await Admin.findOne({ username: 'admin' });
    const hashedPassword = await bcrypt.hash('admin', 10);
    
    if (adminExists) {
      // We also verify/reset the password to "admin" if it was changed
      adminExists.password = hashedPassword;
      adminExists.phoneNumber = '9876543210';
      await adminExists.save();
      console.log('Admin user "admin" verified/reset successfully on database.');
    } else {
      const newAdmin = new Admin({
        username: 'admin',
        password: hashedPassword,
        phoneNumber: '9876543210'
      });
      await newAdmin.save();
      console.log('Default Admin user "admin" created successfully!');
      console.log('Username: admin');
      console.log('Password: admin');
      console.log('Registered Phone: 9876543210');
    }
  } catch (error) {
    console.error('Failed to ensure default admin user:', error);
  }
};

// Check if run directly
if (process.argv[1] && (process.argv[1].endsWith('createAdmin.js') || process.argv[1].endsWith('createAdmin'))) {
  dotenv.config();
  const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/laajo_care';
  console.log('Connecting to MongoDB standalone...');
  mongoose.connect(MONGO_URI)
    .then(async () => {
      await ensureDefaultAdmin();
      mongoose.connection.close();
    })
    .catch(error => {
      console.error('Failed to connect standalone:', error);
      process.exit(1);
    });
}
