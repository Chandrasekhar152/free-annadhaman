const express = require('express');
const db = require('../db');
const router = express.Router();

// Middleware to verify token (simplified for now)
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const jwt = require('jsonwebtoken');
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
        req.user = decoded;
        next();
    } catch (e) {
        res.status(400).json({ message: 'Token is not valid' });
    }
};

// Get all locations
router.get('/', async (req, res) => {
    try {
        const [locations] = await db.query('SELECT * FROM locations');
        res.json(locations);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add a location
router.post('/', auth, async (req, res) => {
    const { name, description, address, latitude, longitude, type, contact_info } = req.body;

    try {
        const [result] = await db.query(
            'INSERT INTO locations (name, description, address, latitude, longitude, type, contact_info, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [name, description, address, latitude, longitude, type, contact_info, req.user.id]
        );
        res.status(201).json({ id: result.insertId, ...req.body });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get location by ID
router.get('/:id', async (req, res) => {
    try {
        const [locations] = await db.query('SELECT * FROM locations WHERE id = ?', [req.params.id]);
        if (locations.length === 0) {
            return res.status(404).json({ message: 'Location not found' });
        }
        res.json(locations[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
