import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { t, skillCategories, indianStates } from '../config/i18n';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Sample data for demo when no backend
const DEMO_WORKERS = [
  { _id:'1', name:'Raju Kumar', skills:[{name:'Tile Installer',experience:10,level:'expert'}], state:'Uttar Pradesh', city:'Lucknow', rating:4.8, totalJobs:45, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:200, dailyRate:1200 },
  { _id:'2', name:'Sunita Devi', skills:[{name:'Cook',experience:8,level:'expert'}], state:'Bihar', city:'Patna', rating:4.9, totalJobs:62, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:150, dailyRate:800 },
  { _id:'3', name:'Ramesh Singh', skills:[{name:'Electrician',experience:15,level:'expert'}], state:'Maharashtra', city:'Mumbai', rating:4.7, totalJobs:88, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:300, dailyRate:1800 },
  { _id:'4', name:'Dr. Priya Sharma', skills:[{name:'Doctor (MBBS)',experience:8,level:'expert'}], state:'Delhi', city:'New Delhi', rating:4.9, totalJobs:320, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:1500, dailyRate:12000 },
  { _id:'5', name:'Adv. Ahmed Khan', skills:[{name:'Advocate / Lawyer',experience:12,level:'expert'}], state:'Rajasthan', city:'Jaipur', rating:4.8, totalJobs:200, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:1000, dailyRate:8000 },
  { _id:'6', name:'Kavita Patel', skills:[{name:'Hair Stylist',experience:7,level:'expert'}], state:'Gujarat', city:'Ahmedabad', rating:4.5, totalJobs:55, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:200, dailyRate:1000 },
  { _id:'7', name:'Suresh Yadav', skills:[{name:'Plumber',experience:12,level:'expert'}], state:'Madhya Pradesh', city:'Bhopal', rating:4.3, totalJobs:40, skillVideo:null, isAadharVerified:true, availability:'available', hourlyRate:250, dailyRate:1400 },
  { _id:'8', name:'CA Mohan Gupta', skills:[{name:'Chartered Accountant',experience:10,level:'expert'}], state:'Karnataka', city:'Bangalore', rating:4.9, totalJobs:180, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:2000, dailyRate:15000 },
  { _id:'9', name:'Geeta Singh', skills:[{name:'Nurse',experience:6,level:'expert'}], state:'Haryana', city:'Gurgaon', rating:4.7, totalJobs:95, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:400, dailyRate:2500 },
  { _id:'10', name:'Rajiv Mehta', skills:[{name:'Web Developer',experience:5,level:'expert'}], state:'Telangana', city:'Hyderabad', rating:4.6, totalJobs:70, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:800, dailyRate:5000 },
  { _id:'11', name:'Farhan Sheikh', skills:[{name:'Carpenter',experience:18,level:'expert'}], state:'West Bengal', city:'Kolkata', rating:4.8, totalJobs:130, skillVideo:'demo', isAadharVerified:true, availability:'busy', hourlyRate:200, dailyRate:1200 },
  { _id:'12', name:'Anita Kumari', skills:[{name:'Physiotherapist',experience:4,level:'intermediate'}], state:'Tamil Nadu', city:'Chennai', rating:4.5, totalJobs:60, skillVideo:'demo', isAadharVerified:true, availability:'available', hourlyRate:600, dailyRate:4000 },
];

export default function SearchWorkers() {
  const { language, user } = useAuth();
  const tx = t[language];
  const navigate = useNavigate();
  const cats = skillCategories[language];

  const [workers, setWorkers] = useState(DEMO_WORKERS);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [availability, setAvailability] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const fetchWorkers = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.skill = search;
      if (selectedState) params.state = selectedState;
      if (availability) params.availability = availability;
      const res = await axios.get(`${API_URL}/workers`, { params });
      if (res.data.workers?.length > 0) setWorkers(res.data.workers);
      else setWorkers(DEMO_WORKERS); // fallback to demo
    } catch {
      setWorkers(DEMO_WORKERS);
    } finally {
      setLoading(false);
    }
  }, [search, selectedState, availability]);

  useEffect(() => {
    const timer = setTimeout(fetchWorkers, 400);
    return () => clearTimeout(timer);
  }, [fetchWorkers]);

  const filteredWorkers = workers.filter(w => {
    if (search && !w.skills?.some(s => s.name.toLowerCase().includes(search.toLowerCase()))) return false;
    if (selectedState && w.state !== selectedState) return false;
    if (availability && w.availability !== availability) return false;
    if (selectedCategory) {
      const cat = cats.find(c => c.id === selectedCategory);
      if (cat && !w.skills?.some(s => cat.skills.some(cs => cs.toLowerCase().includes(s.name.toLowerCase()) || s.name.toLowerCase().includes(cs.toLowerCase())))) return false;
    }
    return true;
  });

  const getInitial = (name) => name?.charAt(0)?.toUpperCase() || '?';
  const gradients = ['linear-gradient(135deg,#0A2540,#3B82F6)', 'linear-gradient(135deg,#0F766E,#2DD4BF)', 'linear-gradient(135deg,#1E3A5F,#60A5FA)', 'linear-gradient(135deg,#7C3AED,#A78BFA)', 'linear-gradient(135deg,#065F46,#10B981)', 'linear-gradient(135deg,#1D4ED8,#93C5FD)', 'linear-gradient(135deg,#374151,#6B7280)'];

  return (
    <div className="app-layout">
      {/* Top Nav */}
      <nav className="top-nav">
        <div className="nav-logo">
          <button style={{background:'none',border:'none',cursor:'pointer',fontSize:20}} onClick={() => navigate(-1)}>←</button>
          <div className="logo-text" style={{marginLeft:8}}>
            <span className="logo-en">Find Workers</span>
            <span className="logo-tagline">कामगार ढूंढें</span>
          </div>
        </div>
        <button className="btn btn-ghost" style={{padding:'8px 14px', fontSize:13}} onClick={() => setShowFilters(!showFilters)}>
          🔧 {tx.filters}
        </button>
      </nav>

      {/* Search Header */}
      <div className="search-header">
        <div className="search-bar">
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder={tx.searchPlaceholder}
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          {search && <button className="btn btn-ghost" style={{padding:'0 14px'}} onClick={() => setSearch('')}>✕</button>}
        </div>

        {/* Category Chips */}
        <div className="filter-tags" style={{marginTop:12}}>
          <button className={`filter-tag ${!selectedCategory ? 'active' : ''}`} onClick={() => setSelectedCategory('')}>
            {tx.allCategories}
          </button>
          {cats.map(cat => (
            <button key={cat.id} className={`filter-tag ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? '' : cat.id)}>
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div style={{background:'white', padding:'16px', borderBottom:'1px solid var(--border)', animation:'fadeIn 0.2s ease'}}>
          <div className="grid-2">
            <div>
              <label className="form-label">{tx.state}</label>
              <select className="form-select" value={selectedState} onChange={e => setSelectedState(e.target.value)}>
                <option value="">-- All States --</option>
                {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">{tx.availability}</label>
              <select className="form-select" value={availability} onChange={e => setAvailability(e.target.value)}>
                <option value="">-- All --</option>
                <option value="available">{tx.available}</option>
                <option value="busy">{tx.busy}</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div style={{padding:'12px 16px', fontSize:14, color:'var(--text-muted)', fontWeight:600}}>
        {loading ? '...' : `${filteredWorkers.length} ${language === 'hi' ? 'कामगार मिले' : 'workers found'}`}
      </div>

      {/* Workers Grid */}
      {loading ? (
        <div className="flex-center" style={{padding:60}}>
          <div className="spinner"></div>
        </div>
      ) : filteredWorkers.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">{tx.noResults}</div>
          <div className="empty-sub">{language === 'hi' ? 'अलग कौशल या स्थान से खोजें' : 'Try different skill or location'}</div>
        </div>
      ) : (
        <div style={{padding:'0 16px 80px'}}>
          {filteredWorkers.map((worker, idx) => (
            <Link to={`/worker/${worker._id}`} key={worker._id} className="worker-card" style={{marginBottom:12}}>
              <div className="worker-avatar" style={{background: gradients[idx % gradients.length]}}>
                {getInitial(worker.name)}
              </div>
              <div className="worker-info">
                <div className="worker-name">
                  {worker.name}
                  {worker.isAadharVerified && <span className="verified-badge">✓ Verified</span>}
                </div>
                <div className="worker-skill">
                  {worker.skills?.[0]?.name} {worker.skills?.length > 1 ? `+${worker.skills.length - 1}` : ''}
                </div>
                <div className="worker-meta">
                  <span className="meta-item">📍 {worker.city || worker.state}</span>
                  {worker.skills?.[0]?.experience && (
                    <span className="meta-item">💼 {worker.skills[0].experience} {tx.yearsExp}</span>
                  )}
                  {worker.rating > 0 && (
                    <span className="meta-item stars">★ {worker.rating}</span>
                  )}
                  {worker.dailyRate && (
                    <span className="meta-item">💰 ₹{worker.dailyRate}/day</span>
                  )}
                </div>
                <div style={{display:'flex', gap:8, flexWrap:'wrap', marginTop:8}}>
                  {worker.skillVideo && <div className="has-video">▶ {tx.watch}</div>}
                  <div style={{
                    display:'inline-flex', alignItems:'center', gap:4,
                    fontSize:12, padding:'4px 10px', borderRadius:50,
                    background: worker.availability === 'available' ? 'rgba(56,161,105,0.1)' : 'rgba(236,201,75,0.2)',
                    color: worker.availability === 'available' ? 'var(--success)' : '#744210',
                    fontWeight:600
                  }}>
                    {worker.availability === 'available' ? '🟢' : '🟡'} {worker.availability}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Bottom Nav */}
      <div className="bottom-nav">
        <Link to="/dashboard" className="nav-item"><span>🏠</span><span>{tx.home}</span></Link>
        <button className="nav-item active"><span>🔍</span><span>{tx.search}</span></button>
        {user?.role === 'recruiter' && (
          <Link to="/post-job" className="nav-item"><span>➕</span><span>{language === 'hi' ? 'पोस्ट' : 'Post'}</span></Link>
        )}
        <Link to="/dashboard" className="nav-item"><span>👤</span><span>{tx.profile}</span></Link>
      </div>
    </div>
  );
}
