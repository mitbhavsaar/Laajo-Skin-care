import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Routes
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import inquiryRoutes from './routes/inquiries.js';
import orderRoutes from './routes/orders.js';
import customerAuthRoutes from './routes/customerAuth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure public/uploads folder exists and serve it statically
const uploadDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Mount API routes
app.use('/api/admin', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/customer', customerAuthRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected' });
});

// Serve frontend SPA in production (if dist exists)
const distDir = path.join(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/laajo_care')
  .then(() => {
    console.log('MongoDB database connected successfully.');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);

      // Self-ping to keep Render service awake on Free Tier
      const selfUrl = process.env.RENDER_EXTERNAL_URL;
      if (selfUrl) {
        const INTERVAL = 14 * 60 * 1000; // 14 minutes
        setInterval(() => {
          fetch(`${selfUrl}/health`)
            .then((res) => {
              console.log(`[Self-Ping] Keep-alive ping sent successfully. Status: ${res.status}`);
            })
            .catch((err) => {
              console.error(`[Self-Ping] Keep-alive ping failed:`, err.message);
            });
        }, INTERVAL);
      }
    });
  })
  .catch(err => {
    console.error('Database connection failed: ', err.message);
  });
