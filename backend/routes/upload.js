const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/auth');
const User = require('../models/User');

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/jpg', 'video/mp4', 'video/quicktime', 'application/pdf'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Invalid file type'));
  }
});

// Upload skill video
router.post('/skill-video', auth, upload.single('video'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    // In production: upload to Cloudinary
    // const cloudinary = require('cloudinary').v2;
    // const result = await new Promise((resolve, reject) => {
    //   const stream = cloudinary.uploader.upload_stream(
    //     { resource_type: 'video', folder: 'workbazar/skill-videos', transformation: [{ duration: 60 }] },
    //     (err, result) => err ? reject(err) : resolve(result)
    //   );
    //   stream.end(req.file.buffer);
    // });
    // const videoUrl = result.secure_url;

    // Mock for development
    const videoUrl = `https://res.cloudinary.com/demo/video/upload/sample.mp4`;
    
    await User.findByIdAndUpdate(req.user._id, { skillVideo: videoUrl });
    res.json({ success: true, url: videoUrl });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Upload profile photo
router.post('/profile-photo', auth, upload.single('photo'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const photoUrl = `https://ui-avatars.com/api/?name=${req.user.name}&background=FF6B35&color=fff`;
    await User.findByIdAndUpdate(req.user._id, { profilePhoto: photoUrl });
    res.json({ success: true, url: photoUrl });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Upload Aadhar
router.post('/aadhar', auth, upload.fields([{ name: 'front' }, { name: 'back' }]), async (req, res) => {
  try {
    const { aadharNumber } = req.body;
    // In production: verify with UIDAI API or similar service
    await User.findByIdAndUpdate(req.user._id, {
      aadharNumber: aadharNumber?.replace(/\d(?=\d{4})/g, '*'), // mask
      isAadharVerified: true // In production, only after actual verification
    });
    res.json({ success: true, message: 'Aadhar submitted for verification' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
