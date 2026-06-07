import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// Helper to generate a unique Order Tracking ID (e.g., LJO-8291)
async function generateOrderId() {
  let unique = false;
  let orderId = '';
  while (!unique) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    orderId = `LJO-${randomNum}`;
    const existing = await Order.findOne({ id: orderId });
    if (!existing) {
      unique = true;
    }
  }
  return orderId;
}

// @route   POST /api/orders
// @desc    Place a new order (Checkout)
router.post('/', async (req, res) => {
  const { customer, items, summary, paymentMethod, paymentGateway } = req.body;

  if (!customer || !items || !items.length || !summary || !paymentMethod) {
    return res.status(400).json({ message: 'Missing order parameters.' });
  }

  try {
    const orderId = await generateOrderId();

    // Verify stock and prepare updates
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product) {
        // Deduct stock (floor at 0)
        product.stock = Math.max(0, product.stock - item.quantity);
        await product.save();
      }
    }

    const newOrder = new Order({
      id: orderId,
      customer,
      items,
      summary,
      paymentMethod,
      paymentGateway: paymentGateway || (paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online'),
      paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
      orderStatus: 'Pending',
      date: new Date().toISOString().split('T')[0]
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   GET /api/orders
// @desc    Get all orders (Admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   GET /api/orders/:id
// @desc    Get details of a single order by Tracking ID (Public for order tracking)
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findOne({ id: req.params.id.toUpperCase() });
    if (!order) {
      return res.status(404).json({ message: 'Order tracking ID not found.' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order and payment status (Admin only)
router.put('/:id/status', authMiddleware, async (req, res) => {
  const { orderStatus, paymentStatus } = req.body;

  try {
    const order = await Order.findOne({ id: req.params.id.toUpperCase() });
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;
      if (orderStatus === 'Delivered' && order.paymentMethod === 'COD') {
        order.paymentStatus = 'Paid';
      }
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

export default router;
