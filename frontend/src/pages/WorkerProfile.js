import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { t } from '../config/i18n';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const DEMO_WORKERS = {
  '1': { _id: '1', name: 'Raju Kumar', skills: [{name:'Tile Installer', experience:10, level:'expert'},{name:'Mason', experience:5, level:'intermediate'}], state:'Uttar Pradesh', district:'Lucknow', city:'Lucknow', rating: 4.8, totalJobs:45, totalReviews:38, skillVideo: 'https://www.w3schools.com/html/mov_bbb.mp4', isAadharVerified:true, availability:'available', hourlyRate:200, dailyRate:1200, bio:'10+ years experience in tile work. Have worked in hotels, offices, homes. Quality work guaranteed.', gender:'male' },
  '2': { _id: '2', name: 'Sunita Devi', skills: [{name:'Cook', experience:8, level:'expert'}], state:'Bihar', city:'Patna', rating: 4.9, totalJobs:62, skillVideo: null, isAadharVerified:true, availability:'available', hourlyRate:150, dailyRate:800, bio:'Expert in North Indian and South Indian cuisines. Available for parties and households.' },
  '3': { _id: '3', name: 'Ramesh Singh', skills: [{name:'Electrician', experience:15, level:'expert'}], state:'Maharashtra', city:'Mumbai', rating: 4.7, totalJobs:88, skillVideo: 'https://www.w3schools.com/html/mov_bbb.mp4', isAadharVerified:true, availability:'available', hourlyRate:300, dailyRate:1800, bio:'Licensed electrician with 15 years experience. Wiring, repairs, installation.' },
};

export default function WorkerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language } = useAuth();
  const tx = t[language];

  const [worker, setWorker] = useState(null);
  const [loading, setLoading] = useState(true);
  const [playVideo, setPlayVideo] = useState(false);
  const [contacted, setContacted] = useState(false);

  useEffect(() => {
    const fetchWorker = async () => {
      try {
        const res = await axios.get(`${API_URL}/workers/${id}`);
        setWorker(res.data.worker);
      } catch {
        setWorker(DEMO_WORKERS[id] || DEMO_WORKERS['1']);
      } finally {
        setLoading(false);
      }
    };
    fetchWorker();
  }, [id]);

  if (loading) return <div className="loading-screen"><div className="spinner"></div></div>;
  if (!worker) return <div className="empty-state"><div className="empty-icon">😕</div><div className="empty-title">Worker not found</div></div>;

  const getInitial = () => worker.name?.charAt(0)?.toUpperCase() || '?';
  const stars = '★'.repeat(Math.floor(worker.rating || 0)) + '☆'.repeat(5 - Math.floor(worker.rating || 0));

  return (
    <div className="app-layout">
      {/* Back Button */}
      <button style={{position:'fixed', top:16, left:16, zIndex:200, background:'rgba(0,0,0,0.5)', border:'none', color:'white', width:40, height:40, borderRadius:'50%', cursor:'pointer', fontSize:18}} onClick={() => navigate(-1)}>←</button>

      {/* Profile Hero */}
      <div className="profile-hero">
        <div className="profile-avatar-lg">{getInitial()}</div>
        <div className="profile-name-lg">{worker.name}</div>
        <div className="profile-skill-lg">
          {worker.skills?.[0]?.name}
          {worker.isAadharVerified && ' ✓ Verified'}
        </div>
        <div style={{marginTop:8, display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap'}}>
          <span>📍 {worker.city || worker.state}</span>
          <span>⭐ {worker.rating} ({worker.totalReviews || 0})</span>
          <span style={{
            background: worker.availability === 'available' ? 'rgba(56,161,105,0.8)' : 'rgba(236,201,75,0.8)',
            padding:'2px 12px', borderRadius:50, fontSize:13
          }}>
            {worker.availability === 'available' ? '🟢 Available' : '🟡 Busy'}
          </span>
        </div>
      </div>

      {/* Profile Content */}
      <div className="profile-content">

        {/* CTA Buttons */}
        <div className="card" style={{display:'flex', gap:10, padding:16, marginBottom:16}}>
          <button className="btn btn-primary" style={{flex:1}} onClick={() => {
            setContacted(true);
            alert(language === 'hi' ? `${worker.name} से संपर्क करें: +91 98XXXXXXXX` : `Contact ${worker.name}: +91 98XXXXXXXX\n(In production, messaging will be available here)`);
          }}>
            📞 {contacted ? 'Contacted!' : tx.contactNow}
          </button>
          <button className="btn btn-outline" style={{flex:1}} onClick={() => {
            if (navigator.share) {
              navigator.share({ title: worker.name, text: `Check out ${worker.name} on WorkBazar`, url: window.location.href });
            } else {
              navigator.clipboard?.writeText(window.location.href);
              alert('Profile link copied!');
            }
          }}>
            🔗 {tx.shareProfile}
          </button>
        </div>

        {/* Skill Video */}
        {worker.skillVideo && (
          <div className="profile-video-card">
            <div className="video-header">🎬 {language === 'hi' ? 'कौशल वीडियो' : 'Skill Video'}</div>
            {!playVideo ? (
              <div style={{position:'relative', background:'#1a202c', minHeight:200, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer'}}
                onClick={() => setPlayVideo(true)}>
                <div style={{textAlign:'center', color:'white'}}>
                  <div style={{fontSize:64, marginBottom:8}}>▶</div>
                  <div style={{fontWeight:700, fontSize:18}}>{tx.watch}</div>
                  <div style={{opacity:0.7, fontSize:13, marginTop:4}}>
                    {language === 'hi' ? 'कौशल का वीडियो देखें' : 'Watch skill demonstration'}
                  </div>
                </div>
              </div>
            ) : (
              <video
                style={{width:'100%', maxHeight:300, background:'#000'}}
                src={worker.skillVideo}
                controls
                autoPlay
              />
            )}
          </div>
        )}

        {/* Quick Stats */}
        <div className="card">
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12, textAlign:'center'}}>
            <div>
              <div style={{fontSize:22, fontWeight:800, color:'var(--sky)'}}>{worker.totalJobs || 0}</div>
              <div style={{fontSize:12, color:'var(--text-muted)'}}>Jobs Done</div>
            </div>
            <div>
              <div style={{fontSize:22, fontWeight:800, color:'var(--accent)'}}>{worker.rating || '-'}</div>
              <div style={{fontSize:12, color:'var(--text-muted)'}}>{stars}</div>
            </div>
            <div>
              <div style={{fontSize:22, fontWeight:800, color:'var(--success)'}}>{worker.skills?.[0]?.experience || 0}</div>
              <div style={{fontSize:12, color:'var(--text-muted)'}}>Years Exp</div>
            </div>
          </div>
        </div>

        {/* Rates */}
        {(worker.hourlyRate || worker.dailyRate) && (
          <div className="card">
            <div style={{fontWeight:700, marginBottom:12}}>💰 {language === 'hi' ? 'दरें' : 'Rates'}</div>
            <div style={{display:'flex', gap:16}}>
              {worker.hourlyRate && (
                <div style={{background:'var(--bg)', padding:'12px 20px', borderRadius:8, flex:1, textAlign:'center'}}>
                  <div style={{fontSize:20, fontWeight:800, color:'var(--sky)'}}>₹{worker.hourlyRate}</div>
                  <div style={{fontSize:12, color:'var(--text-muted)'}}>Per Hour</div>
                </div>
              )}
              {worker.dailyRate && (
                <div style={{background:'var(--bg)', padding:'12px 20px', borderRadius:8, flex:1, textAlign:'center'}}>
                  <div style={{fontSize:20, fontWeight:800, color:'var(--secondary)'}}>₹{worker.dailyRate}</div>
                  <div style={{fontSize:12, color:'var(--text-muted)'}}>Per Day</div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Skills */}
        <div className="card">
          <div style={{fontWeight:700, marginBottom:12}}>🛠️ {tx.skills}</div>
          {worker.skills?.map((skill, i) => (
            <div key={i} style={{display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 0', borderBottom: i < worker.skills.length - 1 ? '1px solid var(--border)' : 'none'}}>
              <div>
                <div style={{fontWeight:600}}>{skill.name}</div>
                <div style={{fontSize:13, color:'var(--text-muted)'}}>{skill.experience} {tx.yearsExp} · {skill.level}</div>
              </div>
              <div className="skill-tag">{skill.level}</div>
            </div>
          ))}
        </div>

        {/* Bio */}
        {worker.bio && (
          <div className="card">
            <div style={{fontWeight:700, marginBottom:8}}>👤 {language === 'hi' ? 'परिचय' : 'About'}</div>
            <p style={{fontSize:14, color:'var(--text-muted)', lineHeight:1.6}}>{worker.bio}</p>
          </div>
        )}

        {/* Location */}
        <div className="card" style={{marginBottom:80}}>
          <div style={{fontWeight:700, marginBottom:8}}>📍 {language === 'hi' ? 'स्थान' : 'Location'}</div>
          <p style={{fontSize:14, color:'var(--text-muted)'}}>
            {[worker.city, worker.district, worker.state].filter(Boolean).join(', ')}
          </p>
        </div>
      </div>
    </div>
  );
}
