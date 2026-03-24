# 🛠️ Work Bazar | काम बाज़ार

> **India's Skill Marketplace** — Find Work. Find Workers. Anywhere.
> मज़दूर से डॉक्टर तक — हर कौशल एक जगह।

---

## 📱 What is Work Bazar?

Work Bazar is a two-sided marketplace that connects:
- **Workers (Kaamgaar)** — Anyone who has a skill (mason, electrician, cook, doctor, etc.)
- **Recruiters (Niyokta)** — Anyone who needs a skilled person (homeowner, contractor, hospital, etc.)

**Key Feature:** Workers upload a **60-second skill video** — recruiters watch the video and hire directly!

---

## 🎯 Features (MVP v1.0)

### For Workers (कामगार):
- ✅ Free registration with phone OTP (Firebase)
- ✅ Aadhar card verification
- ✅ Skill video upload (max 60 seconds)
- ✅ Certificate upload
- ✅ Set hourly/daily rates
- ✅ Profile visible to recruiters worldwide
- ✅ Hindi & English support

### For Recruiters (नियोक्ता):
- ✅ Search workers by skill, location, state
- ✅ Watch skill videos before hiring
- ✅ Post job requirements
- ✅ Filter by availability, rating, experience
- ✅ Contact workers directly

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (free) — https://www.mongodb.com/atlas
- Firebase account (free) — https://console.firebase.google.com
- Cloudinary account (free) — https://cloudinary.com

---

## ⚙️ Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

### Backend .env Setup:
```
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/workbazar
JWT_SECRET=any_random_string_here
PORT=5000
FRONTEND_URL=http://localhost:3000
```

---

## 💻 Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with Firebase config
npm start
```

### Frontend .env Setup:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
...
```

---

## 🔥 Firebase Setup (FREE OTP)

1. Go to https://console.firebase.google.com
2. Click "Add Project" → Name it "workbazar"
3. Go to Authentication → Sign-in Method
4. Enable "Phone" sign-in
5. Add your domain to authorized domains
6. Go to Project Settings → Get Firebase config
7. Copy to frontend `.env` file

**Demo Mode:** If Firebase is not configured, use OTP: `123456`

---

## 🍃 MongoDB Atlas Setup (FREE)

1. Go to https://www.mongodb.com/atlas
2. Create free cluster (M0 - always free)
3. Create database user
4. Get connection string
5. Add to backend `.env` as MONGODB_URI

---

## ☁️ Cloudinary Setup (FREE - Video Storage)

1. Go to https://cloudinary.com
2. Create free account (25GB storage free)
3. Get Cloud Name, API Key, API Secret
4. Add to backend `.env`

---

## 📁 Project Structure

```
workbazar/
├── frontend/                 # React.js Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.js        # Home page
│   │   │   ├── RegisterPage.js       # Multi-step registration
│   │   │   ├── ProfileSetup.js       # Skills + Video upload
│   │   │   ├── DashboardWorker.js    # Worker home
│   │   │   ├── DashboardRecruiter.js # Recruiter home
│   │   │   ├── SearchWorkers.js      # Search + Filter workers
│   │   │   ├── WorkerProfile.js      # Individual worker profile
│   │   │   └── PostJob.js            # Post a job (recruiter)
│   │   ├── context/
│   │   │   └── AuthContext.js        # Auth state management
│   │   ├── config/
│   │   │   ├── firebase.js           # Firebase config
│   │   │   └── i18n.js               # Hindi + English translations
│   │   └── App.css                   # All styles
│   └── package.json
│
├── backend/                  # Node.js + Express Backend
│   ├── models/
│   │   ├── User.js           # Worker + Recruiter model
│   │   └── Job.js            # Job posting model
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── workers.js        # Worker search/profile
│   │   ├── recruiters.js     # Recruiter routes
│   │   ├── jobs.js           # Job CRUD
│   │   └── upload.js         # File upload (video, aadhar)
│   ├── middleware/
│   │   └── auth.js           # JWT middleware
│   ├── server.js             # Main server
│   └── package.json
│
└── README.md
```

---

## 🛣️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/verify-firebase-token | Login/Register with Firebase |
| POST | /api/auth/complete-profile | Complete user profile |
| GET | /api/auth/me | Get current user |
| GET | /api/workers | Search workers |
| GET | /api/workers/:id | Get worker profile |
| PUT | /api/workers/skills | Update worker skills |
| POST | /api/upload/skill-video | Upload skill video |
| POST | /api/upload/aadhar | Upload Aadhar docs |
| GET | /api/jobs | List jobs |
| POST | /api/jobs | Post a job |
| POST | /api/jobs/:id/apply | Apply to job |

---

## 💰 Free Services Used

| Service | What For | Cost |
|---------|----------|------|
| Firebase Phone Auth | OTP Verification | FREE (10k/month) |
| MongoDB Atlas M0 | Database | FREE forever |
| Cloudinary | Video/Image Storage | FREE (25GB) |
| React.js | Frontend | FREE |
| Node.js/Express | Backend | FREE |

**Total Monthly Cost for MVP: ₹0** (within free tiers)

---

## 🔮 Future Features (v2.0)

- [ ] In-app chat/messaging
- [ ] Payment integration (Razorpay - India)
- [ ] GPS-based proximity search
- [ ] AI skill video verification
- [ ] Review & rating system
- [ ] Push notifications (Firebase FCM)
- [ ] Hindi voice search
- [ ] WhatsApp integration for OTP
- [ ] Video calling for interviews
- [ ] Bulk hiring for contractors

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router 6 |
| Styling | Custom CSS (No framework - faster) |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| Auth | Firebase Phone Authentication |
| File Storage | Cloudinary |
| State Management | React Context API |
| i18n | Custom (Hindi + English) |

---

## 📞 Support

Built with ❤️ for India's workforce.

---

*Work Bazar | काम बाज़ार — Connecting India's Talent*
