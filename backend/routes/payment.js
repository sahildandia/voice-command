const express = require('express');
const router = express.Router();
const { createOrder, verifyPayment, getKey } = require('../controllers/paymentController');
const auth = require('../middleware/auth');

router.post('/create-order', auth, createOrder);
router.post('/verify-payment', auth, verifyPayment);
router.get('/get-key', auth, getKey);

module.exports = router;
