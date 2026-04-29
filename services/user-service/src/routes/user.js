const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Otp = require('../models/Otp');

// Mock OTP for development
const MOCK_OTP = '1234';

// POST /api/users/send-otp
router.post('/send-otp', async (req, res) => {
  const { mobile } = req.body;
  if (!mobile) {
    return res.status(400).json({ error: 'Mobile number is required' });
  }

  try {
    const otpCode = MOCK_OTP;
    const expiresAt = new Date(Date.now() + 10 * 60000); // 10 minutes

    // Store the OTP in MongoDB
    const newOtp = new Otp({
      mobile_number: mobile,
      otp_code: otpCode,
      expires_at: expiresAt
    });
    await newOtp.save();

    console.log(`[SIMULATION] SMS sent to ${mobile} with OTP: ${otpCode}`);
    res.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Error sending OTP:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
});

// POST /api/users/verify-otp
router.post('/verify-otp', async (req, res) => {
  const { mobile, otp, fullName, password } = req.body;

  if (!mobile || !otp || !fullName || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    // 1. Verify OTP
    const latestOtp = await Otp.findOne({
      mobile_number: mobile,
      otp_code: otp,
      expires_at: { $gt: new Date() }
    }).sort({ created_at: -1 });

    if (!latestOtp) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // 2. Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // 3. Create User
    const newUser = new User({
      full_name: fullName,
      mobile_number: mobile,
      password_hash: passwordHash
    });
    const savedUser = await newUser.save();

    // 4. Cleanup OTPs for this number
    await Otp.deleteMany({ mobile_number: mobile });

    res.status(201).json({ 
      message: 'User created successfully',
      userId: savedUser._id.toString()
    });
  } catch (error) {
    if (error.code === 11000) { // MongoDB duplicate key error
      return res.status(400).json({ error: 'Mobile number is already registered' });
    }
    
    console.error('Error verifying OTP and creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/users/login
router.post('/login', async (req, res) => {
  const { mobile, password } = req.body;

  if (!mobile || !password) {
    return res.status(400).json({ error: 'Mobile number and password are required' });
  }

  try {
    const user = await User.findOne({ mobile_number: mobile });

    if (!user) {
      return res.status(401).json({ error: 'Invalid mobile number or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid mobile number or password' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, mobile: user.mobile_number, name: user.full_name },
      process.env.JWT_SECRET || 'wanderwallet_secret',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id.toString(),
        name: user.full_name,
        mobile: user.mobile_number
      }
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
