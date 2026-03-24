import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { t, skillCategories } from '../config/i18n';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function ProfileSetup() {
  const navigate = useNavigate();
  const { language, updateUser } = useAuth();
  const tx = t[language];
  const cats = skillCategories[language];

  const [step, setStep] = useState(0); // 0=skills, 1=video, 2=rates
  const [selectedCategory, setSelectedCategory] = useState('');
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ name: '', experience: 1, level: 'intermediate' });
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState('');
  const [certificates, setCertificates] = useState([]);
  const [certFile, setCertFile] = useState(null);
  const [certName, setCertName] = useState('');
  const [rates, setRates] = useState({ hourlyRate: '', dailyRate: '', availability: 'available' });
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const addSkill = () => {
    if (!newSkill.name) return toast.error('Enter skill name');
    setSkills([...skills, newSkill]);
    setNewSkill({ name: '', experience: 1, level: 'intermediate' });
    toast.success('Skill added!');
  };

  const removeSkill = (i) => setSkills(skills.filter((_, idx) => idx !== i));

  const handleVideoSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) return toast.error('Video size should be less than 100MB');
    setVideoFile(file);
    setVideoPreview(URL.createObjectURL(file));
  };

  const handleSaveSkills = async () => {
    if (skills.length === 0) return toast.error('Add at least one skill');
    setLoading(true);
    try {
      await axios.put(`${API_URL}/workers/skills`, { skills, ...rates });
      setStep(1);
    } catch (err) {
      toast.error('Error saving skills');
    } finally {
      setLoading(false);
    }
  };

  const handleUploadVideo = async () => {
    if (!videoFile) return toast.error('Please select a skill video');
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('video', videoFile);
      await axios.post(`${API_URL}/upload/skill-video`, fd, {
        onUploadProgress: e => setUploadProgress(Math.round(e.loaded / e.total * 100))
      });
      toast.success(tx.videoRecorded);
      setStep(2);
    } catch (err) {
      toast.error('Error uploading video');
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  const handleFinish = async () => {
    navigate('/dashboard');
    toast.success(language === 'hi' ? '🎉 आपकी प्रोफ़ाइल तैयार है! अब काम मिलेगा।' : '🎉 Profile complete! Start getting hired!');
  };

  return (
    <div className="auth-page" style={{background: 'linear-gradient(135deg, #FFF8F5, #FFE8DC)', alignItems: 'flex-start', paddingTop: 20}}>
      <div className="auth-card animate-in" style={{maxWidth: 520}}>

        {/* Header */}
        <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:24}}>
          <div className="logo-icon">🛠️</div>
          <div>
            <div style={{fontWeight:800, fontSize:18, color:'var(--secondary)'}}>
              {language === 'hi' ? 'अपना कौशल दिखाएं' : 'Showcase Your Skills'}
            </div>
            <div style={{fontSize:13, color:'var(--text-muted)'}}>
              {language === 'hi' ? 'नियोक्ता आपको देखेंगे' : 'Recruiters will discover you'}
            </div>
          </div>
        </div>

        {/* Step Progress */}
        <div className="step-progress" style={{marginBottom:24}}>
          {['कौशल/Skills', 'वीडियो/Video', 'दरें/Rates'].map((s, i) => (
            <React.Fragment key={i}>
              <div className={`step-dot ${step > i ? 'done' : step === i ? 'active' : ''}`}>
                {step > i ? '✓' : i + 1}
              </div>
              {i < 2 && <div className={`step-line ${step > i ? 'done' : ''}`}></div>}
            </React.Fragment>
          ))}
        </div>

        {/* === SKILLS STEP === */}
        {step === 0 && (
          <div className="animate-in">
            <h3 style={{fontWeight:700, marginBottom:16}}>
              {language === 'hi' ? 'अपने कौशल चुनें' : 'Select Your Skills'}
            </h3>

            {/* Category Filter */}
            <div className="form-group">
              <label className="form-label">{language === 'hi' ? 'श्रेणी चुनें' : 'Select Category'}</label>
              <div className="chip-select">
                {cats.map(cat => (
                  <button key={cat.id} className={`chip ${selectedCategory === cat.id ? 'selected' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}>
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick skill chips */}
            {selectedCategory && (
              <div className="form-group">
                <label className="form-label">{language === 'hi' ? 'जल्दी जोड़ें' : 'Quick Add'}</label>
                <div className="chip-select">
                  {cats.find(c => c.id === selectedCategory)?.skills.map(skill => (
                    <button key={skill} className="chip" onClick={() => {
                      if (!skills.find(s => s.name === skill)) {
                        setSkills([...skills, { name: skill, experience: 1, level: 'intermediate' }]);
                        toast.success(`${skill} added!`);
                      }
                    }}>
                      + {skill}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom skill input */}
            <div className="form-group">
              <label className="form-label">{language === 'hi' ? 'या खुद लिखें' : 'Or type custom skill'}</label>
              <div style={{display:'flex', gap:8, flexWrap:'wrap'}}>
                <input className="form-input" style={{flex:1, minWidth:160}} placeholder="Skill name..."
                  value={newSkill.name} onChange={e => setNewSkill({...newSkill, name: e.target.value})} />
                <input className="form-input" style={{width:80}} type="number" min={0} max={50}
                  placeholder="Yrs" value={newSkill.experience}
                  onChange={e => setNewSkill({...newSkill, experience: Number(e.target.value)})} />
                <select className="form-select" style={{width:130}} value={newSkill.level}
                  onChange={e => setNewSkill({...newSkill, level: e.target.value})}>
                  <option value="beginner">{tx.beginner}</option>
                  <option value="intermediate">{tx.intermediate}</option>
                  <option value="expert">{tx.expert}</option>
                </select>
                <button className="btn btn-primary" style={{padding:'12px 16px'}} onClick={addSkill}>+ Add</button>
              </div>
            </div>

            {/* Added skills */}
            {skills.length > 0 && (
              <div className="form-group">
                <label className="form-label" style={{color:'var(--success)'}}>✓ Added Skills ({skills.length})</label>
                <div style={{display:'flex', flexWrap:'wrap', gap:8}}>
                  {skills.map((s, i) => (
                    <div key={i} className="skill-tag" style={{display:'flex', alignItems:'center', gap:6}}>
                      {s.name} · {s.experience}yr
                      <span style={{cursor:'pointer', color:'var(--danger)'}} onClick={() => removeSkill(i)}>×</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certificate */}
            <div className="form-group">
              <label className="form-label">
                {language === 'hi' ? 'प्रमाण पत्र (वैकल्पिक)' : 'Certificates (Optional)'}
              </label>
              <div style={{display:'flex', gap:8}}>
                <input className="form-input" style={{flex:1}} placeholder="Certificate name..."
                  value={certName} onChange={e => setCertName(e.target.value)} />
                <label className="btn btn-outline" style={{cursor:'pointer', padding:'12px 16px'}}>
                  📄 Upload
                  <input type="file" style={{display:'none'}} accept=".pdf,.jpg,.png"
                    onChange={e => setCertFile(e.target.files[0])} />
                </label>
                <button className="btn btn-ghost" onClick={() => {
                  if (certName && certFile) {
                    setCertificates([...certificates, {name: certName, file: certFile}]);
                    setCertName(''); setCertFile(null);
                  }
                }}>+</button>
              </div>
              {certificates.map((c, i) => (
                <div key={i} className="cert-item">
                  <div className="cert-name">📄 {c.name}</div>
                  <div className="cert-status">✓ Uploaded</div>
                </div>
              ))}
            </div>

            <button className="btn btn-primary btn-full" onClick={handleSaveSkills} disabled={loading || skills.length === 0}>
              {loading ? tx.loading : tx.next + ' →'}
            </button>
          </div>
        )}

        {/* === VIDEO STEP === */}
        {step === 1 && (
          <div className="animate-in">
            <h3 style={{fontWeight:700, marginBottom:8}}>
              {language === 'hi' ? 'कौशल वीडियो अपलोड करें' : 'Upload Skill Video'}
            </h3>
            <p style={{fontSize:14, color:'var(--text-muted)', marginBottom:20}}>
              {language === 'hi'
                ? '30-60 सेकंड का वीडियो अपलोड करें जो आपका काम दिखाए। यही नियोक्ता पहले देखेंगे!'
                : 'Upload a 30-60 second video showing your work. This is what recruiters see first!'}
            </p>

            <div className="info-box">
              💡 {language === 'hi'
                ? 'टिप: अच्छी रोशनी में वीडियो बनाएं। अपना काम करते हुए दिखाएं।'
                : 'Tip: Record in good light. Show yourself doing the actual work.'}
            </div>

            {!videoPreview ? (
              <label className="file-upload-area">
                <div className="upload-icon">🎬</div>
                <div className="upload-label">{tx.uploadSkillVideo}</div>
                <div className="upload-sub">{tx.videoInfo}</div>
                <div className="upload-sub" style={{marginTop:8}}>MP4, MOV · Max 100MB</div>
                <input type="file" style={{display:'none'}} accept="video/mp4,video/quicktime,video/*"
                  onChange={handleVideoSelect} />
              </label>
            ) : (
              <div>
                <video className="video-preview" src={videoPreview} controls />
                <div style={{display:'flex', gap:8, marginTop:12}}>
                  <label className="btn btn-ghost" style={{cursor:'pointer', flex:1}}>
                    🔄 {language === 'hi' ? 'बदलें' : 'Change'}
                    <input type="file" style={{display:'none'}} accept="video/*" onChange={handleVideoSelect} />
                  </label>
                </div>
              </div>
            )}

            {uploadProgress > 0 && uploadProgress < 100 && (
              <div style={{margin:'12px 0'}}>
                <div style={{background:'var(--bg)', borderRadius:8, overflow:'hidden', height:8}}>
                  <div style={{background:'var(--sky)', width:`${uploadProgress}%`, height:'100%', transition:'width 0.3s'}}></div>
                </div>
                <p style={{fontSize:13, color:'var(--text-muted)', marginTop:4}}>{uploadProgress}% uploaded...</p>
              </div>
            )}

            <button className="btn btn-primary btn-full mt-16" onClick={handleUploadVideo}
              disabled={loading || !videoFile}>
              {loading ? `${tx.loading} ${uploadProgress}%` : (language === 'hi' ? 'वीडियो अपलोड करें' : 'Upload Video')}
            </button>
            <button className="btn btn-ghost btn-full mt-8" onClick={() => setStep(2)}>
              {tx.skip} →
            </button>
          </div>
        )}

        {/* === RATES STEP === */}
        {step === 2 && (
          <div className="animate-in">
            <h3 style={{fontWeight:700, marginBottom:8}}>
              {language === 'hi' ? 'अपनी दरें और उपलब्धता' : 'Your Rates & Availability'}
            </h3>
            <p style={{fontSize:14, color:'var(--text-muted)', marginBottom:20}}>
              {language === 'hi' ? 'नियोक्ता इन्हें देखेंगे। बाद में बदल सकते हैं।' : 'Recruiters will see these. You can change later.'}
            </p>

            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">{tx.hourlyRate}</label>
                <input className="form-input" type="number" placeholder="e.g. 150"
                  value={rates.hourlyRate} onChange={e => setRates({...rates, hourlyRate: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">{tx.dailyRate}</label>
                <input className="form-input" type="number" placeholder="e.g. 800"
                  value={rates.dailyRate} onChange={e => setRates({...rates, dailyRate: e.target.value})} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{tx.availability}</label>
              <div className="chip-select">
                {['available', 'busy', 'unavailable'].map(a => (
                  <button key={a} className={`chip ${rates.availability === a ? 'selected' : ''}`}
                    onClick={() => setRates({...rates, availability: a})}>
                    {a === 'available' ? '🟢 ' : a === 'busy' ? '🟡 ' : '🔴 '}
                    {language === 'hi' ? (a === 'available' ? 'उपलब्ध' : a === 'busy' ? 'व्यस्त' : 'अनुपलब्ध') : a}
                  </button>
                ))}
              </div>
            </div>

            <div className="alert alert-success">
              🎉 {language === 'hi'
                ? 'शानदार! आपकी प्रोफ़ाइल तैयार है। नियोक्ता अब आपको खोज सकते हैं!'
                : 'Great! Your profile is ready. Recruiters can now find you!'}
            </div>

            <button className="btn btn-success btn-full" onClick={handleFinish}>
              ✓ {language === 'hi' ? 'प्रोफ़ाइल पूर्ण करें!' : 'Complete Profile!'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
