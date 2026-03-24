const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT
const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'workbazar_secret', { expiresIn: '30d' });

// POST /api/auth/send-otp
// Uses Firebase client-side OTP - backend just validates the Firebase ID token
router.post('/verify-firebase-token', async (req, res) => {
  try {
    const { firebaseToken, phone } = req.body;
    // In production, verify firebaseToken with firebase-admin
    // For MVP, we trust the phone number after Firebase client verification
    
    let user = await User.findOne({ phone });
    const isNewUser = !user;
    
    if (!user) {
      user = new User({ phone, isPhoneVerified: true, name: '' });
      await user.save();
    } else {
      user.isPhoneVerified = true;
      await user.save();
    }
    
    const token = generateToken(user._id);
    res.json({ success: true, token, user, isNewUser });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/auth/complete-profile
router.post('/complete-profile', require('../middleware/auth'), async (req, res) => {
  try {
    const { name, role, email, state, district, city, gender, dateOfBirth } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, role, email, state, district, city, gender, dateOfBirth, isProfileComplete: true },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/auth/me
router.get('/me', require('../middleware/auth'), async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;
