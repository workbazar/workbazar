const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  titleHi: { type: String },
  description: { type: String },
  category: { type: String, required: true },
  skills: [{ type: String }],

  jobType: { type: String, enum: ['hourly', 'daily', 'contract', 'permanent'], default: 'daily' },
  duration: { type: String }, // "2 hours", "3 days", "1 month"
  workersNeeded: { type: Number, default: 1 },

  budget: {
    min: { type: Number },
    max: { type: Number },
    type: { type: String, enum: ['fixed', 'negotiable'] }
  },

  location: {
    country: { type: String, default: 'India' },
    state: { type: String },
    district: { type: String },
    city: { type: String },
    isRemote: { type: Boolean, default: false }
  },

  status: { type: String, enum: ['open', 'in_progress', 'completed', 'cancelled'], default: 'open' },
  applicants: [{
    worker: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    appliedAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' }
  }],

  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date }
});

module.exports = mongoose.model('Job', jobSchema);
