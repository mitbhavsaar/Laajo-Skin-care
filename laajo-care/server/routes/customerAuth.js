import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Customer from '../models/Customer.js';
import Order from '../models/Order.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'laajo_care_super_secret_jwt_key_2026_xYz';

// Helper Middleware for Customer Auth verification
const customerAuth = async (req, res, next) => {
  const authHeader = req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token, authorization denied.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.customer = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is not valid.' });
  }
};

// @route   POST /api/customer/register
// @desc    Register a new customer (Standard Sign-up)
router.post('/register', async (req, res) => {
  const { name, email, password, mobile, address, city, state, zip } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please enter all required fields.' });
  }

  try {
    const customerExists = await Customer.findOne({ email });
    if (customerExists) {
      return res.status(400).json({ message: 'Account already exists with this email.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const savedAddresses = [];
    if (address && city && state && zip) {
      savedAddresses.push({ address, city, state, zip });
    }

    const newCustomer = new Customer({
      name,
      email,
      password: hashedPassword,
      mobile,
      savedAddresses
    });

    await newCustomer.save();

    // Retroactively link any past guest orders matching this email
    await Order.updateMany(
      { "customer.email": email.toLowerCase(), customerId: null },
      { customerId: newCustomer._id }
    );

    const token = jwt.sign(
      { id: newCustomer._id, email: newCustomer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      customer: newCustomer
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/customer/register-after-checkout
// @desc    Register a customer using details from an order
router.post('/register-after-checkout', async (req, res) => {
  const { orderId, password } = req.body;

  if (!orderId || !password) {
    return res.status(400).json({ message: 'Missing order ID or password.' });
  }

  try {
    const order = await Order.findOne({ id: orderId.toUpperCase() });
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    const email = order.customer.email.toLowerCase();
    const customerExists = await Customer.findOne({ email });
    if (customerExists) {
      return res.status(400).json({ message: 'Account already exists with this email. Please sign in instead.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newCustomer = new Customer({
      name: order.customer.name,
      email,
      password: hashedPassword,
      mobile: order.customer.mobile,
      savedAddresses: [{
        address: order.customer.address,
        city: order.customer.city,
        state: order.customer.state,
        zip: order.customer.zip
      }]
    });

    await newCustomer.save();

    // Link this order and all other matching guest orders to this customer ID
    await Order.updateMany(
      { "customer.email": email, customerId: null },
      { customerId: newCustomer._id }
    );

    const token = jwt.sign(
      { id: newCustomer._id, email: newCustomer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      customer: newCustomer
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/customer/login
// @desc    Authenticate customer & get token
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Please enter all fields.' });
  }

  try {
    const customer = await Customer.findOne({ email: email.toLowerCase() });
    if (!customer) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: customer._id, email: customer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      customer
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/customer/profile
// @desc    Get customer profile
router.get('/profile', customerAuth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.customer.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found.' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/customer/orders
// @desc    Get all orders placed by the customer
router.get('/orders', customerAuth, async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.customer.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
