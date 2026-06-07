import express from 'express';
import Inquiry from '../models/Inquiry.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// @route   POST /api/inquiries
// @desc    Submit a new wholesale inquiry
router.post('/', async (req, res) => {
  const { 
    fullName, companyName, mobile, email, 
    city, state, productRequirement, quantity 
  } = req.body;

  if (!fullName || !companyName || !mobile || !email || !city || !state || !productRequirement || !quantity) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    const newInquiry = new Inquiry({
      fullName,
      companyName,
      mobile,
      email,
      city,
      state,
      productRequirement,
      quantity: Number(quantity)
    });

    const savedInquiry = await newInquiry.save();
    res.status(201).json(savedInquiry);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   GET /api/inquiries
// @desc    Get all wholesale inquiries (Admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

// @route   PUT /api/inquiries/:id/status
// @desc    Update inquiry status (Admin only)
router.put('/:id/status', authMiddleware, async (req, res) => {
  const { status } = req.body;

  if (!status || !['New', 'In Discussion', 'Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ message: 'Valid status is required.' });
  }

  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }

    inquiry.status = status;
    const updatedInquiry = await inquiry.save();
    res.json(updatedInquiry);
  } catch (error) {
    res.status(500).json({ message: 'Server error: ' + error.message });
  }
});

export default router;
