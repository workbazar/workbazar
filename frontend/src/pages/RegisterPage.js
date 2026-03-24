import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuth } from '../context/AuthContext';
import { t, indianStates } from '../config/i18n';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const STEPS = {
  ROLE: 0,
  PHONE: 1,
  OTP: 2,
  BASIC: 3,
  LOCATION: 4,
  AADHAR: 5,
};

export default function RegisterPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, language, switchLanguage } = useAuth();
  const tx = t[language];

  const [step, setStep] = useState(STEPS.ROLE);
  const [role, setRole] = useState(location.state?.role || 'worker');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [countdown, setCountdown] = useState(0);

  const [formData, setFormData] = useState({
    name: '', email: '', gender: '', dateOfBirth: '',
    state: '', district: '', city: '', pincode: '',
    aadharNumber: '', aadharFront: null, aadharBack: null,
    companyName: ''
  });

  const otpRefs = useRef([]);
  const recaptchaRef = useRef(null);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const t = setTimeout(() => setCountdown(c => c - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [countdown]);

  const setupRecaptcha = () => {
    if (!recaptchaRef.current) {
      recaptchaRef.current = new RecaptchaVerifier(auth, 'recaptcha-container', { size: 'invisible' });
    }
    return recaptchaRef.current;
  };

  const sendOTP = async () => {
    if (!phone || phone.length < 10) return toast.error('Enter valid phone number');
    setLoading(true);
    try {
      const phoneNum = phone.startsWith('+') ? phone : `+91${phone}`;
      const verifier = setupRecaptcha();
      const result = await signInWithPhoneNumber(auth, phoneNum, verifier);
      setConfirmationResult(result);
      setStep(STEPS.OTP);
      setCountdown(60);
      toast.success(tx.otpSent);
    } catch (err) {
      console.error(err);
      // For dev: skip Firebase if not configured
      if (err.code === 'auth/invalid-api-key' || err.code === 'auth/app-not-initialized') {
        toast.info('Demo mode: Use OTP 123456');
        setStep(STEPS.OTP);
        setCountdown(60);
      } else {
        toast.error('Failed to send OTP. Check Firebase config.');
      }
    } finally {
      setLoading(false);
    }
  };

  const verifyOTP = async () => {
    const otpVal = otp.join('');
    if (otpVal.length !== 6) return toast.error('Enter 6 digit OTP');
    setLoading(true);
    try {
      let firebaseToken = 'demo_token';
      if (confirmationResult) {
        const result = await confirmationResult.confirm(otpVal);
        firebaseToken = await result.user.getIdToken();
      } else if (otpVal !== '123456') {
        toast.error('Invalid OTP (demo: use 123456)');
        setLoading(false);
        return;
      }

      const res = await axios.post(`${API_URL}/auth/verify-firebase-token`, {
        firebaseToken,
        phone: phone.startsWith('+') ? phone : `+91${phone}`
      });

      login(res.data.token, res.data.user);
      setStep(STEPS.BASIC);
    } catch (err) {
      toast.error('Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpInput = (val, idx) => {
    if (!/^\d*$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[idx] = val.slice(-1);
    setOtp(newOtp);
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
    if (!val && idx > 0) otpRefs.current[idx - 1]?.focus();
  };

  const handleBasic = async () => {
    if (!formData.name) return toast.error('Please enter your name');
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/auth/complete-profile`, {
        ...formData, role
      });
      setStep(STEPS.LOCATION);
    } catch (err) {
      toast.error('Error saving profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLocation = () => {
    if (!formData.state) return toast.error('Please select state');
    setStep(STEPS.AADHAR);
  };

  const handleAadhar = async () => {
    if (!formData.aadharNumber || formData.aadharNumber.length !== 12) {
      return toast.error('Enter valid 12-digit Aadhar number');
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('aadharNumber', formData.aadharNumber);
      if (formData.aadharFront) fd.append('front', formData.aadharFront);
      if (formData.aadharBack) fd.append('back', formData.aadharBack);
      await axios.post(`${API_URL}/upload/aadhar`, fd);

      // Go to skill setup for workers, dashboard for recruiters
      if (role === 'worker') {
        navigate('/setup');
      } else {
        navigate('/dashboard');
      }
      toast.success(tx.welcomeMsg);
    } catch (err) {
      toast.error('Error submitting Aadhar');
    } finally {
      setLoading(false);
    }
  };

  const totalSteps = 5;
  const currentStepNum = Math.min(step, totalSteps);

  return (
    <div className="auth-page">
      <div id="recaptcha-container"></div>
      <div className="auth-card animate-in">

        {/* Logo */}
        <div className="auth-header">
          <div className="logo" style={{justifyContent: 'center', marginBottom: 12}}>
            <div className="logo-icon">🛠️</div>
            <div className="logo-text">
              <span className="logo-en">WorkBazar</span>
              <span className="logo-tagline">WorkBazar</span>
            </div>
          </div>

          {step > STEPS.ROLE && (
            <div className="lang-toggle" style={{justifyContent: 'center', display: 'inline-flex', marginBottom: 8}}>
              <button className={`lang-btn ${language === 'hi' ? 'active' : ''}`} onClick={() => switchLanguage('hi')}>हिंदी</button>
              <button className={`lang-btn ${language === 'en' ? 'active' : ''}`} onClick={() => switchLanguage('en')}>EN</button>
            </div>
          )}
        </div>

        {/* Step Progress */}
        {step > STEPS.ROLE && step < STEPS.AADHAR + 1 && (
          <div className="step-progress">
            {[1, 2, 3, 4, 5].map((s, i) => (
              <React.Fragment key={s}>
                <div className={`step-dot ${currentStepNum > i + 1 ? 'done' : currentStepNum === i + 1 ? 'active' : ''}`}>
                  {currentStepNum > i + 1 ? '✓' : s}
                </div>
                {i < 4 && <div className={`step-line ${currentStepNum > i + 1 ? 'done' : ''}`}></div>}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* === STEP: ROLE SELECT === */}
        {step === STEPS.ROLE && (
          <div className="animate-in">
            <h2 className="auth-title" style={{textAlign:'center', marginBottom:8}}>
              {language === 'hi' ? 'आप कौन हैं?' : 'Who are you?'}
            </h2>
            <p className="auth-sub text-center" style={{marginBottom:24}}>
              {language === 'hi' ? 'अपनी भूमिका चुनें' : 'Select your role'}
            </p>
            <div className="role-selector">
              <div
                className={`role-option ${role === 'worker' ? 'selected' : ''}`}
                onClick={() => setRole('worker')}
              >
                <span className="role-option-icon">👷</span>
                <div className="role-option-label">{tx.worker}</div>
                <div className="role-option-label-hi">{tx.lookingForWork}</div>
              </div>
              <div
                className={`role-option ${role === 'recruiter' ? 'selected' : ''}`}
                onClick={() => setRole('recruiter')}
              >
                <span className="role-option-icon">🏢</span>
                <div className="role-option-label">{tx.recruiter}</div>
                <div className="role-option-label-hi">{tx.lookingForWorkers}</div>
              </div>
            </div>
            <button className="btn btn-primary btn-full mt-24" onClick={() => setStep(STEPS.PHONE)}>
              {tx.next} →
            </button>
            <button className="btn btn-ghost btn-full mt-8" onClick={() => navigate('/')}>
              ← {language === 'hi' ? 'वापस' : 'Back'}
            </button>
          </div>
        )}

        {/* === STEP: PHONE === */}
        {step === STEPS.PHONE && (
          <div className="animate-in">
            <h2 className="auth-title" style={{textAlign:'center', marginBottom:4}}>{tx.step1}</h2>
            <p className="auth-sub text-center" style={{marginBottom:24}}>
              {language === 'hi' ? 'आपका मोबाइल नंबर दर्ज करें' : 'Enter your mobile number'}
            </p>
            <div className="form-group">
              <label className="form-label">{tx.phone}</label>
              <div style={{display:'flex', gap:8}}>
                <input
                  className="form-input"
                  style={{width: 70}}
                  value="+91"
                  readOnly
                />
                <input
                  className="form-input"
                  type="tel"
                  placeholder={tx.enterPhone}
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  maxLength={10}
                />
              </div>
            </div>
            <div className="info-box">
              ℹ️ {language === 'hi' ? 'OTP सत्यापन के लिए Firebase का उपयोग किया जाता है (निःशुल्क)' : 'Firebase is used for OTP verification (Free)'}
            </div>
            <button className="btn btn-primary btn-full" onClick={sendOTP} disabled={loading || phone.length < 10}>
              {loading ? tx.loading : tx.sendOTP}
            </button>
            <button className="btn btn-ghost btn-full mt-8" onClick={() => setStep(STEPS.ROLE)}>← {tx.back}</button>
          </div>
        )}

        {/* === STEP: OTP === */}
        {step === STEPS.OTP && (
          <div className="animate-in">
            <h2 className="auth-title" style={{textAlign:'center', marginBottom:4}}>{tx.enterOTP}</h2>
            <p className="auth-sub text-center" style={{marginBottom:24}}>
              +91 {phone}
            </p>
            <div className="otp-inputs">
              {otp.map((val, i) => (
                <input
                  key={i}
                  ref={el => otpRefs.current[i] = el}
                  className="otp-box"
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={val}
                  onChange={e => handleOtpInput(e.target.value, i)}
                  onKeyDown={e => e.key === 'Backspace' && !val && i > 0 && otpRefs.current[i - 1]?.focus()}
                />
              ))}
            </div>
            <div className="info-box">
              💡 {language === 'hi' ? 'Demo मोड में: 123456 उपयोग करें' : 'Demo mode: Use 123456'}
            </div>
            <button className="btn btn-primary btn-full" onClick={verifyOTP} disabled={loading || otp.join('').length !== 6}>
              {loading ? tx.loading : tx.verifyOTP}
            </button>
            {countdown > 0 ? (
              <p className="text-muted text-center mt-8" style={{fontSize:13}}>{countdown}s में OTP दोबारा भेजें</p>
            ) : (
              <button className="btn btn-ghost btn-full mt-8" onClick={sendOTP}>{tx.resendOTP}</button>
            )}
          </div>
        )}

        {/* === STEP: BASIC INFO === */}
        {step === STEPS.BASIC && (
          <div className="animate-in">
            <h2 className="auth-title" style={{textAlign:'center', marginBottom:4}}>{tx.step2}</h2>
            <div className="form-group">
              <label className="form-label">{tx.name} *</label>
              <input className="form-input" placeholder="Rahul Kumar / राहुल कुमार"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
            </div>
            {role === 'recruiter' && (
              <div className="form-group">
                <label className="form-label">{tx.companyName}</label>
                <input className="form-input" placeholder="ABC Construction / ABC निर्माण"
                  value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">{tx.email}</label>
              <input className="form-input" type="email" placeholder="email@example.com"
                value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">{tx.gender}</label>
                <select className="form-select" value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
                  <option value="">Select / चुनें</option>
                  <option value="male">{tx.male}</option>
                  <option value="female">{tx.female}</option>
                  <option value="other">{tx.other}</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">{tx.dob}</label>
                <input className="form-input" type="date" value={formData.dateOfBirth}
                  onChange={e => setFormData({...formData, dateOfBirth: e.target.value})} />
              </div>
            </div>
            <button className="btn btn-primary btn-full" onClick={handleBasic} disabled={loading}>
              {loading ? tx.loading : tx.next + ' →'}
            </button>
          </div>
        )}

        {/* === STEP: LOCATION === */}
        {step === STEPS.LOCATION && (
          <div className="animate-in">
            <h2 className="auth-title" style={{textAlign:'center', marginBottom:4}}>{tx.step3}</h2>
            <div className="form-group">
              <label className="form-label">{tx.state} *</label>
              <select className="form-select" value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})}>
                <option value="">-- {tx.state} --</option>
                {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">{tx.district}</label>
                <input className="form-input" placeholder="District / जिला"
                  value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">{tx.city}</label>
                <input className="form-input" placeholder="City / शहर"
                  value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Pincode</label>
              <input className="form-input" placeholder="110001" maxLength={6}
                value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value.replace(/\D/g,'')})} />
            </div>
            <button className="btn btn-primary btn-full" onClick={handleLocation}>
              {tx.next} →
            </button>
          </div>
        )}

        {/* === STEP: AADHAR === */}
        {step === STEPS.AADHAR && (
          <div className="animate-in">
            <h2 className="auth-title" style={{textAlign:'center', marginBottom:4}}>{tx.aadharVerification}</h2>
            <div className="info-box">🔒 {tx.aadharInfo}</div>
            <div className="form-group">
              <label className="form-label">{tx.aadharNumber} *</label>
              <input
                className="form-input"
                type="text"
                placeholder="XXXX XXXX XXXX"
                maxLength={14}
                value={formData.aadharNumber.replace(/(\d{4})(?=\d)/g, '$1 ')}
                onChange={e => setFormData({...formData, aadharNumber: e.target.value.replace(/\D/g,'').slice(0,12)})}
              />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">{tx.uploadAadharFront}</label>
                <label className={`file-upload-area ${formData.aadharFront ? 'has-file' : ''}`} style={{padding:16}}>
                  <div className="upload-icon">{formData.aadharFront ? '✅' : '📷'}</div>
                  <div className="upload-label" style={{fontSize:12}}>
                    {formData.aadharFront ? formData.aadharFront.name : 'Click to upload'}
                  </div>
                  <input type="file" style={{display:'none'}} accept="image/*"
                    onChange={e => setFormData({...formData, aadharFront: e.target.files[0]})} />
                </label>
              </div>
              <div className="form-group">
                <label className="form-label">{tx.uploadAadharBack}</label>
                <label className={`file-upload-area ${formData.aadharBack ? 'has-file' : ''}`} style={{padding:16}}>
                  <div className="upload-icon">{formData.aadharBack ? '✅' : '📷'}</div>
                  <div className="upload-label" style={{fontSize:12}}>
                    {formData.aadharBack ? formData.aadharBack.name : 'Click to upload'}
                  </div>
                  <input type="file" style={{display:'none'}} accept="image/*"
                    onChange={e => setFormData({...formData, aadharBack: e.target.files[0]})} />
                </label>
              </div>
            </div>
            <button className="btn btn-primary btn-full" onClick={handleAadhar} disabled={loading}>
              {loading ? tx.loading : (role === 'worker' ? (language === 'hi' ? 'आगे: कौशल जोड़ें →' : 'Next: Add Skills →') : tx.submit)}
            </button>
            <button className="btn btn-ghost btn-full mt-8" onClick={() => role === 'worker' ? navigate('/setup') : navigate('/dashboard')}>
              {tx.skip} (Later)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
