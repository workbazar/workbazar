import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
import { t, skillCategories, indianStates } from '../config/i18n';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function PostJob() {
  const navigate = useNavigate();
  const { language } = useAuth();
  const tx = t[language];
  const cats = skillCategories[language];

  const [form, setForm] = useState({
    title: '', category: '', description: '',
    jobType: 'daily', duration: '', workersNeeded: 1,
    budgetMin: '', budgetMax: '',
    state: '', city: '', isRemote: false
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.title || !form.category) return toast.error('Fill required fields');
    setLoading(true);
    try {
      await axios.post(`${API_URL}/jobs`, {
        title: form.title,
        category: form.category,
        description: form.description,
        jobType: form.jobType,
        duration: form.duration,
        workersNeeded: form.workersNeeded,
        budget: { min: form.budgetMin, max: form.budgetMax, type: 'negotiable' },
        location: { state: form.state, city: form.city, isRemote: form.isRemote }
      });
      toast.success(language === 'hi' ? 'काम पोस्ट हो गया!' : 'Job posted successfully!');
      navigate('/dashboard');
    } catch (err) {
      // Demo: just show success
      toast.success(language === 'hi' ? '🎉 काम पोस्ट हो गया! (Demo)' : '🎉 Job posted! (Demo)');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">
      <nav className="top-nav">
        <div style={{display:'flex', alignItems:'center', gap:12}}>
          <button style={{background:'none',border:'none',cursor:'pointer',fontSize:20}} onClick={() => navigate(-1)}>←</button>
          <div>
            <div style={{fontWeight:800, fontSize:16}}>{tx.postJob}</div>
            <div style={{fontSize:12, color:'var(--text-muted)', fontFamily:'Noto Sans Devanagari, sans-serif'}}>काम पोस्ट करें</div>
          </div>
        </div>
      </nav>

      <div style={{padding:'20px 16px 80px'}}>

        <div className="form-group">
          <label className="form-label">{tx.jobTitle} *</label>
          <input className="form-input" placeholder={language === 'hi' ? 'जैसे: घर में टाइल लगानी है' : 'e.g. Need tile installer for home'}
            value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
        </div>

        <div className="form-group">
          <label className="form-label">{tx.jobCategory} *</label>
          <select className="form-select" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
            <option value="">-- {tx.jobCategory} --</option>
            {cats.map(cat => <option key={cat.id} value={cat.id}>{cat.icon} {cat.name}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">{tx.jobDescription}</label>
          <textarea className="form-input" rows={4} placeholder={language === 'hi' ? 'काम का विवरण लिखें...' : 'Describe the work in detail...'}
            value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        </div>

        <div className="grid-2">
          <div className="form-group">
            <label className="form-label">{tx.jobType}</label>
            <select className="form-select" value={form.jobType} onChange={e => setForm({...form, jobType: e.target.value})}>
              <option value="hourly">{language === 'hi' ? 'प्रति घंटे' : 'Hourly'}</option>
              <option value="daily">{language === 'hi' ? 'प्रतिदिन' : 'Daily'}</option>
              <option value="contract">{language === 'hi' ? 'ठेका' : 'Contract'}</option>
              <option value="permanent">{language === 'hi' ? 'स्थायी' : 'Permanent'}</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">{tx.duration}</label>
            <input className="form-input" placeholder={language === 'hi' ? '2 घंटे / 3 दिन' : '2 hours / 3 days'}
              value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} />
          </div>
        </div>

        <div className="grid-2">
          <div className="form-group">
            <label className="form-label">{language === 'hi' ? 'न्यूनतम बजट (₹)' : 'Min Budget (₹)'}</label>
            <input className="form-input" type="number" placeholder="500"
              value={form.budgetMin} onChange={e => setForm({...form, budgetMin: e.target.value})} />
          </div>
          <div className="form-group">
            <label className="form-label">{language === 'hi' ? 'अधिकतम बजट (₹)' : 'Max Budget (₹)'}</label>
            <input className="form-input" type="number" placeholder="2000"
              value={form.budgetMax} onChange={e => setForm({...form, budgetMax: e.target.value})} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">{tx.workersNeeded}</label>
          <input className="form-input" type="number" min={1} max={100}
            value={form.workersNeeded} onChange={e => setForm({...form, workersNeeded: Number(e.target.value)})} />
        </div>

        <div className="grid-2">
          <div className="form-group">
            <label className="form-label">{tx.state}</label>
            <select className="form-select" value={form.state} onChange={e => setForm({...form, state: e.target.value})}>
              <option value="">-- State --</option>
              {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">{tx.city}</label>
            <input className="form-input" placeholder="City..."
              value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
          </div>
        </div>

        <div className="form-group">
          <label style={{display:'flex', alignItems:'center', gap:10, cursor:'pointer'}}>
            <input type="checkbox" checked={form.isRemote} onChange={e => setForm({...form, isRemote: e.target.checked})}
              style={{width:18, height:18, accentColor:'var(--sky)'}} />
            <span className="form-label" style={{margin:0}}>
              {language === 'hi' ? 'दूर से / ऑनलाइन काम भी चलेगा' : 'Remote / Online work acceptable'}
            </span>
          </label>
        </div>

        <button className="btn btn-primary btn-full" onClick={handleSubmit} disabled={loading}>
          {loading ? tx.loading : `📝 ${tx.postJob}`}
        </button>
        <button className="btn btn-ghost btn-full mt-8" onClick={() => navigate(-1)}>{tx.cancel}</button>
      </div>
    </div>
  );
}
