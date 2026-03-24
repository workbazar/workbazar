import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { t } from '../config/i18n';

export default function DashboardRecruiter() {
  const { user, logout, language } = useAuth();
  const tx = t[language];
  const navigate = useNavigate();

  const getInitial = () => user?.name?.charAt(0)?.toUpperCase() || '?';

  return (
    <div className="app-layout">
      <nav className="top-nav">
        <div className="nav-logo">
          <div className="logo-icon" style={{width:36,height:36,fontSize:18}}>🛠️</div>
          <div className="logo-text">
            <span className="logo-en">WorkBazar</span>
            <span className="logo-tagline">WorkBazar</span>
          </div>
        </div>
        <div className="nav-actions">
          <div className="avatar" style={{background:'var(--accent2)'}}>{getInitial()}</div>
          <button className="btn btn-ghost" style={{padding:'8px 16px', fontSize:13}} onClick={logout}>{tx.logout}</button>
        </div>
      </nav>

      <div className="dashboard-header recruiter-dash">
        <div className="dash-greeting" style={{fontFamily:"Syne,sans-serif"}}>
          {language === 'hi' ? `नमस्ते, ${user?.name || 'नियोक्ता'} 🏢` : `Hello, ${user?.name || 'Recruiter'} 🏢`}
        </div>
        <div className="dash-sub">
          {language === 'hi' ? 'आज कौन सा कामगार चाहिए?' : 'Who do you need today?'}
        </div>
        <div style={{display:'flex', gap:12, marginTop:16, flexWrap:'wrap'}}>
          <div style={{background:'rgba(255,255,255,0.15)', borderRadius:8, padding:'8px 16px', fontSize:13}}>
            📋 {user?.jobsPosted || 0} {language === 'hi' ? 'काम पोस्ट किए' : 'Jobs Posted'}
          </div>
          {user?.companyName && (
            <div style={{background:'rgba(255,255,255,0.15)', borderRadius:8, padding:'8px 16px', fontSize:13}}>
              🏢 {user.companyName}
            </div>
          )}
        </div>
      </div>

      {/* Search Bar Quick */}
      <div style={{padding:'16px 16px 8px'}}>
        <div className="search-bar" style={{maxWidth:'100%'}} onClick={() => navigate('/search')}>
          <div className="search-input-wrap" style={{flex:1}}>
            <span className="search-icon">🔍</span>
            <input className="search-input" placeholder={language === 'hi' ? 'कामगार खोजें - टाइल मिस्त्री, इलेक्ट्रिशियन...' : 'Search workers - tile installer, electrician...'}
              style={{cursor:'pointer'}} readOnly />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="section-heading">
        ⚡ {language === 'hi' ? 'त्वरित क्रिया' : 'Quick Actions'}
      </div>
      <div className="dashboard-actions">
        <Link to="/search" className="action-card">
          <div className="action-icon">🔍</div>
          <div className="action-label">{tx.findWorkers}</div>
          <div className="action-label-hi">कामगार ढूंढें</div>
        </Link>
        <Link to="/post-job" className="action-card">
          <div className="action-icon">📝</div>
          <div className="action-label">{tx.postJob}</div>
          <div className="action-label-hi">काम पोस्ट करें</div>
        </Link>
        <Link to="/search" className="action-card">
          <div className="action-icon">🎬</div>
          <div className="action-label">Watch Videos</div>
          <div className="action-label-hi">वीडियो देखें</div>
        </Link>
        <Link to="/search" className="action-card">
          <div className="action-icon">⭐</div>
          <div className="action-label">Top Rated</div>
          <div className="action-label-hi">शीर्ष रेटेड</div>
        </Link>
      </div>

      {/* Tips */}
      <div style={{padding:'0 16px 80px'}}>
        <div className="section-heading" style={{padding:'0 0 12px'}}>
          💡 {language === 'hi' ? 'उपयोगी सुझाव' : 'How it works'}
        </div>
        {[
          { icon:'🔍', en:'Search by skill, location or category', hi:'कौशल, स्थान या श्रेणी से खोजें' },
          { icon:'🎬', en:'Watch skill videos before hiring', hi:'रखने से पहले कौशल वीडियो देखें' },
          { icon:'📍', en:'Find workers near your location', hi:'अपने पास के कामगार ढूंढें' },
          { icon:'💬', en:'Contact directly and discuss work', hi:'सीधे संपर्क करें और काम तय करें' },
        ].map((tip, i) => (
          <div key={i} className="card" style={{display:'flex', gap:12, alignItems:'center', padding:'14px 16px', marginBottom:10}}>
            <span style={{fontSize:24}}>{tip.icon}</span>
            <div>
              <div style={{fontWeight:600, fontSize:14}}>{tip.en}</div>
              <div style={{fontSize:13, color:'var(--text-muted)', fontFamily:'Noto Sans Devanagari, sans-serif'}}>{tip.hi}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-nav">
        <button className="nav-item active"><span>🏠</span><span>{tx.home}</span></button>
        <Link to="/search" className="nav-item"><span>🔍</span><span>{tx.search}</span></Link>
        <Link to="/post-job" className="nav-item"><span>➕</span><span>{language === 'hi' ? 'पोस्ट' : 'Post'}</span></Link>
        <Link to="/dashboard" className="nav-item"><span>👤</span><span>{tx.profile}</span></Link>
      </div>
    </div>
  );
}
