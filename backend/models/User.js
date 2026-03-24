const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Info
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, trim: true, lowercase: true },
  password: { type: String },
  role: { type: String, enum: ['worker', 'recruiter'], required: true },
  language: { type: String, enum: ['en', 'hi'], default: 'hi' },

  // Location
  country: { type: String, default: 'India' },
  state: { type: String },
  district: { type: String },
  city: { type: String },
  pincode: { type: String },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },

  // Profile
  profilePhoto: { type: String },
  bio: { type: String, maxlength: 500 },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ['male', 'female', 'other'] },

  // Verification
  isPhoneVerified: { type: Boolean, default: false },
  isAadharVerified: { type: Boolean, default: false },
  aadharNumber: { type: String }, // store hashed
  aadharFront: { type: String },
  aadharBack: { type: String },

  // Worker specific
  skills: [{
    name: { type: String },
    nameHi: { type: String },
    category: { type: String },
    experience: { type: Number }, // years
    level: { type: String, enum: ['beginner', 'intermediate', 'expert'] }
  }],
  skillVideo: { type: String }, // Cloudinary URL
  skillVideoDuration: { type: Number }, // seconds, max 60
  hourlyRate: { type: Number },
  dailyRate: { type: Number },
  availability: { type: String, enum: ['available', 'busy', 'unavailable'], default: 'available' },
  certificates: [{
    name: { type: String },
    issuer: { type: String },
    fileUrl: { type: String },
    verified: { type: Boolean, default: false }
  }],

  // Recruiter specific
  companyName: { type: String },
  companyType: { type: String },
  jobsPosted: { type: Number, default: 0 },

  // Stats
  rating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  totalJobs: { type: Number, default: 0 },

  // Account
  isActive: { type: Boolean, default: true },
  isProfileComplete: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (this.isModified('password') && this.password) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  this.updatedAt = Date.now();
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.aadharNumber;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
