const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// GET /api/recruiters/:id
router.get('/:id', async (req, res) => {
  try {
    const recruiter = await User.findOne({ _id: req.params.id, role: 'recruiter' })
      .select('-password -aadharNumber');
    if (!recruiter) return res.status(404).json({ message: 'Recruiter not found' });
    res.json({ success: true, recruiter });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/recruiters/profile
router.put('/profile', auth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.user._id, req.body, { new: true });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
