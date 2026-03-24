import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { t } from '../config/i18n';

export default function DashboardWorker() {
  const { user, logout, language } = useAuth();
  const tx = t[language];
  const navigate = useNavigate();

  const getInitial = () => user?.name?.charAt(0)?.toUpperCase() || '?';
  const greeting = () => {
    const h = new Date().getHours();
    if (language === 'hi') {
      if (h < 12) return 'सुप्रभात';
      if (h < 17) return 'नमस्ते';
      return 'शुभ संध्या';
    }
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="app-layout">
      {/* Top Nav */}
      <nav className="top-nav">
        <div className="nav-logo">
          <div className="logo-icon" style={{width:36,height:36,fontSize:18}}>🛠️</div>
          <div className="logo-text">
            <span className="logo-en">WorkBazar</span>
            <span className="logo-tagline">WorkBazar</span>
          </div>
        </div>
        <div className="nav-actions">
          <div className="avatar" onClick={() => navigate('/setup')} title="Edit Profile">{getInitial()}</div>
          <button className="btn btn-ghost" style={{padding:'8px 16px', fontSize:13}} onClick={logout}>
            {tx.logout}
          </button>
        </div>
      </nav>

      {/* Dashboard Header */}
      <div className="dashboard-header worker-dash">
        <div className="dash-greeting" style={{fontFamily:"Syne,sans-serif"}}>{greeting()}, {user?.name || 'Worker'} 👋</div>
        <div className="dash-sub">
          {language === 'hi' ? 'आज का दिन अच्छा हो! काम ढूंढें।' : 'Have a great day! Find work.'}
        </div>
        {/* Status */}
        <div style={{display:'flex', gap:12, marginTop:16, flexWrap:'wrap'}}>
          <div className="dash-stat-pill">
            ⭐ {user?.rating || '0'} Rating
          </div>
          <div className="dash-stat-pill">
            💼 {user?.totalJobs || '0'} {language === 'hi' ? 'काम' : 'Jobs'}
          </div>
          <div className={`dash-stat-pill ${user?.availability === 'available' ? 'green-pill' : ''}`}>
            {user?.availability === 'available' ? '🟢' : '🔴'} {user?.availability || 'Available'}
          </div>
        </div>
      </div>

      {/* Profile Completion Alert */}
      {!user?.isProfileComplete && (
        <div style={{padding:'12px 16px'}}>
          <div className="alert alert-warning">
            ⚠️ {language === 'hi' ? 'प्रोफ़ाइल अधूरी है! ' : 'Profile incomplete! '}
            <Link to="/setup" style={{color:'var(--sky)', fontWeight:700}}>
              {language === 'hi' ? 'अभी पूरा करें →' : 'Complete now →'}
            </Link>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="section-heading">
        ⚡ {language === 'hi' ? 'त्वरित क्रिया' : 'Quick Actions'}
      </div>
      <div className="dashboard-actions">
        <Link to="/setup" className="action-card">
          <div className="action-icon">👤</div>
          <div className="action-label">{tx.myProfile}</div>
          <div className="action-label-hi">मेरी प्रोफ़ाइल</div>
        </Link>
        <Link to="/search" className="action-card">
          <div className="action-icon">🔍</div>
          <div className="action-label">{tx.findWork}</div>
          <div className="action-label-hi">काम ढूंढें</div>
        </Link>
        <Link to="/setup" className="action-card">
          <div className="action-icon">🎬</div>
          <div className="action-label">Skill Video</div>
          <div className="action-label-hi">कौशल वीडियो</div>
        </Link>
        <Link to="/search" className="action-card">
          <div className="action-icon">📋</div>
          <div className="action-label">{tx.myJobs}</div>
          <div className="action-label-hi">मेरे काम</div>
        </Link>
      </div>

      {/* My Skills */}
      {user?.skills?.length > 0 && (
        <div style={{padding:'0 16px 20px'}}>
          <div className="section-heading" style={{padding:'0 0 12px'}}>
            🛠️ {language === 'hi' ? 'मेरे कौशल' : 'My Skills'}
          </div>
          <div className="skill-tags">
            {user.skills.map((s, i) => (
              <div key={i} className="skill-tag">
                {s.name} · {s.experience} yr · {s.level}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Video Status */}
      {user?.skillVideo ? (
        <div style={{padding:'0 16px 20px'}}>
          <div className="card" >
            <div style={{display:'flex', alignItems:'center', gap:12}}>
              <span style={{fontSize:32}}>🎬</span>
              <div>
                <div style={{fontWeight:700, color:'var(--success)'}}>
                  {language === 'hi' ? 'वीडियो अपलोड हो गया ✓' : 'Skill Video Uploaded ✓'}
                </div>
                <div style={{fontSize:13, color:'var(--text-muted)'}}>
                  {language === 'hi' ? 'नियोक्ता आपका वीडियो देख सकते हैं' : 'Recruiters can view your video'}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{padding:'0 16px 20px'}}>
          <div className="card" style={{background:'rgba(59,130,246,0.03)', border:'2px dashed var(--sky)'}}>
            <div style={{display:'flex', alignItems:'center', gap:12}}>
              <span style={{fontSize:32}}>🎬</span>
              <div style={{flex:1}}>
                <div style={{fontWeight:700}}>
                  {language === 'hi' ? 'कौशल वीडियो नहीं है' : 'No Skill Video Yet'}
                </div>
                <div style={{fontSize:13, color:'var(--text-muted)'}}>
                  {language === 'hi' ? 'वीडियो से 3x ज़्यादा काम मिलता है!' : '3x more jobs with a skill video!'}
                </div>
              </div>
              <Link to="/setup" className="btn btn-primary" style={{fontSize:13, padding:'10px 16px'}}>
                Upload
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Nav */}
      <div className="bottom-nav">
        <button className="nav-item active">
          <span>🏠</span>
          <span>{tx.home}</span>
        </button>
        <Link to="/search" className="nav-item">
          <span>🔍</span>
          <span>{tx.search}</span>
        </Link>
        <Link to="/setup" className="nav-item">
          <span>👤</span>
          <span>{tx.profile}</span>
        </Link>
      </div>
    </div>
  );
}
