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
import { ensureDefaultAdmin } from './createAdmin.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(cors((req, callback) => {
  let corsOptions;
  const origin = req.header('Origin');
  const host = req.header('Host');
  
  const isSameOrigin = origin && host && (origin.replace(/^https?:\/\//, '') === host);
  const isLocalhost = origin && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  const isAllowedEnv = origin && process.env.FRONTEND_URL && origin === process.env.FRONTEND_URL;
  const isRender = origin && /\.onrender\.com$/.test(origin);

  if (!origin || isSameOrigin || isLocalhost || isAllowedEnv || isRender) {
    corsOptions = { origin: true, credentials: true };
  } else {
    corsOptions = { origin: false };
  }
  callback(null, corsOptions);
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

// Serve static frontend files in production
const distPath = path.join(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  // Fallback to index.html for SPA router
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads') || req.path === '/health') {
      return next();
    }
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/laajo_care')
  .then(async () => {
    console.log('MongoDB database connected successfully.');
    await ensureDefaultAdmin();
  })
  .catch(err => {
    console.error('Database connection failed: ', err.message);
  });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
