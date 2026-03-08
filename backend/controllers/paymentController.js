const Razorpay = require('razorpay');
const Transaction = require('../models/Transaction');
const crypto = require('crypto');

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

exports.createOrder = async (req, res) => {
  const { amount, receiver } = req.body;

  try {
    const options = {
      amount: amount * 100, // amount in the smallest currency unit
      currency: 'INR',
    };
    const order = await instance.orders.create(options);

    const transaction = new Transaction({
      userId: req.user.id,
      receiver,
      amount,
      razorpayOrderId: order.id,
    });
    await transaction.save();

    res.json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const body = razorpay_order_id + '|' + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  if (expectedSignature === razorpay_signature) {
    await Transaction.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        status: 'completed',
      }
    );
    res.json({ msg: 'Payment verified' });
  } else {
    res.status(400).json({ msg: 'Invalid signature' });
  }
};

exports.getKey = (req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID });
};
