const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// GET /api/jobs
router.get('/', async (req, res) => {
  try {
    const { category, state, district, page = 1, limit = 20 } = req.query;
    const filter = { status: 'open' };
    if (category) filter.category = { $regex: category, $options: 'i' };
    if (state) filter['location.state'] = state;
    if (district) filter['location.district'] = district;

    const jobs = await Job.find(filter)
      .populate('recruiter', 'name companyName profilePhoto rating state district')
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Job.countDocuments(filter);
    res.json({ success: true, jobs, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/jobs
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'recruiter') return res.status(403).json({ message: 'Only recruiters can post jobs' });
    const job = new Job({ ...req.body, recruiter: req.user._id });
    await job.save();
    res.status(201).json({ success: true, job });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/jobs/:id/apply
router.post('/:id/apply', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    
    const alreadyApplied = job.applicants.find(a => a.worker.toString() === req.user._id.toString());
    if (alreadyApplied) return res.status(400).json({ message: 'Already applied' });
    
    job.applicants.push({ worker: req.user._id });
    await job.save();
    res.json({ success: true, message: 'Applied successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
