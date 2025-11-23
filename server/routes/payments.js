const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const db = require('../db');
const router = express.Router();

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder'
});

// Create Order
router.post('/orders', async (req, res) => {
    const { amount, currency } = req.body;

    try {
        const options = {
            amount: amount * 100, // amount in the smallest currency unit
            currency,
            receipt: `receipt_${Date.now()}`
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error });
    }
});

// Verify Payment
router.post('/verify', async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, user_id, plan_type } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'secret_placeholder')
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        try {
            // Calculate dates
            const startDate = new Date();
            let endDate = new Date();
            if (plan_type === 'monthly') {
                endDate.setMonth(endDate.getMonth() + 1);
            } else if (plan_type === 'quarterly') {
                endDate.setMonth(endDate.getMonth() + 3);
            }

            await db.query(
                'INSERT INTO subscriptions (user_id, plan_type, start_date, end_date, status, payment_id) VALUES (?, ?, ?, ?, ?, ?)',
                [user_id, plan_type, startDate, endDate, 'active', razorpay_payment_id]
            );

            res.json({ status: 'success' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error saving subscription' });
        }
    } else {
        res.status(400).json({ status: 'failure' });
    }
});

module.exports = router;
