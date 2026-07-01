const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  submitInquiry,
  getAllInquiries,
  getStats,
  updateStatus,
} = require('../controllers/inquiryController');

// Public route
router.post('/', submitInquiry);

// Protected routes (admin only)
router.get('/', auth, getAllInquiries);
router.get('/stats', auth, getStats);
router.patch('/:id/status', auth, updateStatus);

module.exports = router;
