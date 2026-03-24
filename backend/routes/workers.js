const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// GET /api/workers - Search workers
router.get('/', async (req, res) => {
  try {
    const { skill, state, district, city, availability, page = 1, limit = 20, lat, lng } = req.query;
    
    const filter = { role: 'worker', isActive: true };
    if (skill) filter['skills.name'] = { $regex: skill, $options: 'i' };
    if (state) filter.state = state;
    if (district) filter.district = district;
    if (city) filter.city = { $regex: city, $options: 'i' };
    if (availability) filter.availability = availability;

    const workers = await User.find(filter)
      .select('-password -aadharNumber')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ rating: -1, createdAt: -1 });

    const total = await User.countDocuments(filter);
    res.json({ success: true, workers, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/workers/:id - Get worker profile
router.get('/:id', async (req, res) => {
  try {
    const worker = await User.findOne({ _id: req.params.id, role: 'worker' })
      .select('-password -aadharNumber');
    if (!worker) return res.status(404).json({ success: false, message: 'Worker not found' });
    res.json({ success: true, worker });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/workers/profile - Update worker profile
router.put('/profile', auth, async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/workers/skills - Update skills
router.put('/skills', auth, async (req, res) => {
  try {
    const { skills, hourlyRate, dailyRate } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { skills, hourlyRate, dailyRate },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
