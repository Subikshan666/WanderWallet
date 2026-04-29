const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// --- 1. User Registration ---
router.post('/register', async (req, res) => {
    const { name, mobileNumber, password } = req.body;

    if (!name || !mobileNumber || !password) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        const existingUser = await User.findOne({ mobileNumber });
        if (existingUser) {
            return res.status(400).json({ error: "Mobile number already registered" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({
            name,
            mobileNumber,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ 
            message: "User registered in K8s MongoDB! ☸️",
            userId: newUser._id 
        });

    } catch (error) {
        console.error("K8s Registration Error:", error);
        res.status(500).json({ error: "Database error during registration" });
    }
});

// --- 2. User Login ---
router.post('/login', async (req, res) => {
    const { mobileNumber, password } = req.body;

    try {
        const user = await User.findOne({ mobileNumber });
        if (!user) {
            return res.status(401).json({ error: "Invalid mobile number or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid mobile number or password" });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET || 'wanderwallet_secret',
            { expiresIn: '1h' }
        );

        res.status(200).json({
            message: "Login successful!",
            token,
            user: { id: user._id, name: user.name, mobileNumber: user.mobileNumber }
        });

    } catch (error) {
        res.status(500).json({ error: "Database error during login" });
    }
});

module.exports = router;
