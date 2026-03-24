import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { t, skillCategories } from '../config/i18n';

export default function LandingPage() {
  const navigate = useNavigate();
  const { language, switchLanguage } = useAuth();
  const tx = t[language];
  const cats = skillCategories[language];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="landing">

      {/* ── ANIMATED BACKGROUND ─── */}
      <div className="landing-bg">
        <div className="landing-bg-grid" />
        <div className="landing-bg-orb landing-bg-orb-1" />
        <div className="landing-bg-orb landing-bg-orb-2" />
      </div>

      {/* ── NAV ─────────────────── */}
      <nav className="landing-nav">
        <div className="logo">
          <div className="logo-icon">🛠️</div>
          <div className="logo-text">
            <span className="logo-en" style={{ color: 'white', fontFamily: 'Syne, sans-serif', fontSize: 20 }}>
              WorkBazar
            </span>
            <span className="logo-tagline" style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10.5 }}>
              India's Skill Marketplace
            </span>
          </div>
        </div>

        <div className="landing-nav-right" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="lang-toggle">
            <button className={`lang-btn ${language === 'hi' ? 'active' : ''}`} onClick={() => switchLanguage('hi')}>हिंदी</button>
            <button className={`lang-btn ${language === 'en' ? 'active' : ''}`} onClick={() => switchLanguage('en')}>EN</button>
          </div>
        </div>
      </nav>

      {/* ── HERO ────────────────── */}
      <section className="hero">
        <div className={`hero-eyebrow wb-a1`} style={{ opacity: visible ? 1 : 0 }}>
          <span className="pulse-dot" />
          🇮🇳 &nbsp;India's Verified Skill Marketplace
        </div>

        <h1 className="hero-title wb-a2" style={{ opacity: visible ? 1 : 0 }}>
          Every Skill.<br />
          <span className="wb-highlight">Every Worker.</span><br />
          One Platform.
        </h1>

        <p className="hero-punchline wb-a3" style={{ opacity: visible ? 1 : 0 }}>
          {language === 'hi'
            ? '"Har Kaam, Har Jagah"'
            : '"Har Kaam, Har Jagah"'
          }
        </p>

        <p className="hero-sub wb-a4" style={{ opacity: visible ? 1 : 0 }}>
          From daily labourers to lawyers, masons to doctors — discover verified professionals
          with skill videos. Hire in minutes, anywhere in India.
        </p>

        {/* ── ROLE CARDS ── */}
        <div className="role-cards wb-a5" style={{ opacity: visible ? 1 : 0 }}>

          {/* WORKER */}
          <div className="role-card worker-card" onClick={() => navigate('/register', { state: { role: 'worker' } })}>
            <span className="role-card-accent" />
            <div className="role-icon-wrap">
              <span style={{ fontSize: 28 }}>👷</span>
            </div>
            <div className="role-title">I'm a Worker</div>
            <p className="role-sub">
              Register free. Upload a 60-second skill video. Get hired by hour, day, or permanently — across India.
            </p>
            <div className="role-cta">
              Get Hired Free <span>→</span>
            </div>
          </div>

          {/* RECRUITER */}
          <div className="role-card recruiter-card" onClick={() => navigate('/register', { state: { role: 'recruiter' } })}>
            <span className="role-card-accent" />
            <div className="role-icon-wrap">
              <span style={{ fontSize: 28 }}>🏢</span>
            </div>
            <div className="role-title">I'm Hiring</div>
            <p className="role-sub">
              Search verified workers, watch their skill videos, and hire directly. From mason to CA — all in one place.
            </p>
            <div className="role-cta" style={{ color: 'var(--success)' }}>
              Find Workers <span>→</span>
            </div>
          </div>

        </div>
      </section>

      {/* ── TRUST STRIP ─────────── */}
      <div className="trust-strip">
        {[
          { num: '100%', accent: true, label: 'Free Registration' },
          { num: '60s',   accent: true, label: 'Skill Video Upload' },
          { num: '18+',   accent: false, label: 'Job Categories' },
          { num: 'Pan India', accent: false, label: 'Coverage' },
        ].map((s, i) => (
          <div key={i} className="trust-item">
            <span className="trust-num">
              {s.accent ? <span className="trust-accent">{s.num}</span> : s.num}
            </span>
            <span className="trust-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* ── HOW IT WORKS ──────────── */}
      <section className="how-section">
        <p className="section-label">Simple Process</p>
        <h2 className="section-title-dark">How WorkBazar Works</h2>
        <p className="section-sub-dark">Three steps to connect talent with opportunity</p>

        <div className="steps-grid">
          {[
            {
              icon: '📱', step: 'STEP 01',
              title: 'Register with Phone',
              desc: 'Sign up using your mobile number. OTP verified in seconds — no email or documents needed to start.'
            },
            {
              icon: '🎬', step: 'STEP 02',
              title: 'Upload Skill Video + Aadhar',
              desc: 'Record a 60-second video showing your actual skill. Verify identity with Aadhar for the verified badge.'
            },
            {
              icon: '🤝', step: 'STEP 03',
              title: 'Get Discovered & Hired',
              desc: 'Recruiters search, watch your video, and contact you directly. You control your availability and rates.'
            },
          ].map((s, i) => (
            <div key={i} className="step-card">
              <div className="step-num">{s.step}</div>
              <span className="step-icon">{s.icon}</span>
              <div className="step-title">{s.title}</div>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES (light bg) ── */}
      <section className="categories-section">
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform:'uppercase', color:'var(--sky)', marginBottom: 10 }}>
          All Sectors
        </p>
        <h2 className="section-title">Every Skill. One Platform.</h2>
        <p className="section-sub">From daily labour to legal, medical to digital</p>

        <div className="categories-grid">
          {cats.map(cat => (
            <div key={cat.id} className="cat-chip" onClick={() => navigate('/search')}>
              <span>{cat.icon}</span><span>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── LIVE DEMO PREVIEW ────── */}
      <section className="preview-section">
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform:'uppercase', color:'var(--sky)', marginBottom: 10 }}>
          Live Preview
        </p>
        <h2 className="section-title" style={{ marginBottom: 6 }}>This is what recruiters see</h2>
        <p className="section-sub" style={{ marginBottom: 32 }}>
          Your skill video makes all the difference
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent:'center', flexWrap:'wrap' }}>

          {/* Sample worker cards */}
          {[
            { name:'Raju Kumar', skill:'🏗️ Tile Installer', loc:'Lucknow, UP', exp:10, rate:'₹1,200/day', rating:4.9, jobs:45, grad:'linear-gradient(135deg,#0A2540,#3B82F6)', avail:true },
            { name:'Dr. Priya Sharma', skill:'🏥 Doctor (MBBS)', loc:'New Delhi', exp:8, rate:'₹12,000/day', rating:4.9, jobs:320, grad:'linear-gradient(135deg,#0F766E,#2DD4BF)', avail:true },
            { name:'Adv. Ahmed Khan', skill:'⚖️ Advocate', loc:'Jaipur, RJ', exp:12, rate:'₹8,000/day', rating:4.8, jobs:200, grad:'linear-gradient(135deg,#7C3AED,#A78BFA)', avail:true },
          ].map((w, i) => (
            <div key={i} className="worker-card" style={{ maxWidth: 320, cursor:'default', border:'1.5px solid var(--border)' }}>
              <div className="worker-avatar" style={{ background: w.grad }}>
                {w.name.charAt(0)}
              </div>
              <div className="worker-info">
                <div className="worker-name">
                  {w.name}
                  <span className="verified-badge">✓ Verified</span>
                </div>
                <div className="worker-skill">{w.skill}</div>
                <div className="worker-meta">
                  <span className="meta-item">📍 {w.loc}</span>
                  <span className="meta-item">💼 {w.exp} yrs</span>
                  <span className="meta-item stars">★ {w.rating}</span>
                </div>
                <div style={{ display:'flex', gap:6, marginTop:6, flexWrap:'wrap' }}>
                  <span className="has-video">▶ Watch Video</span>
                  <span className="availability-dot available">🟢 Available</span>
                  <span style={{ fontSize:11, fontWeight:700, color:'var(--navy)', marginTop:'auto' }}>{w.rate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 36, display:'flex', gap: 14, justifyContent:'center', flexWrap:'wrap' }}>
          <button className="btn btn-dark btn-lg" onClick={() => navigate('/register', { state: { role: 'worker' } })}>
            Register as Worker — Free →
          </button>
          <button className="btn btn-outline btn-lg" onClick={() => navigate('/register', { state: { role: 'recruiter' } })}
            style={{ background: 'transparent', color:'var(--sky)', borderColor:'var(--sky)' }}>
            Start Hiring Workers →
          </button>
        </div>
      </section>

      {/* ── FOOTER ──────────────── */}
      <footer className="landing-footer">
        <div className="logo logo-white" style={{ justifyContent:'center', marginBottom: 16 }}>
          <div className="logo-icon">🛠️</div>
          <div className="logo-text">
            <span style={{ fontFamily:'Syne,sans-serif', fontSize:20, fontWeight:800, color:'white', letterSpacing:'-0.5px' }}>
              WorkBazar
            </span>
            <span style={{ fontSize:11, color:'rgba(255,255,255,0.35)', marginTop:2 }}>
              Har Kaam, Har Jagah
            </span>
          </div>
        </div>

        <div className="footer-links">
          <a href="#" className="footer-link">Privacy Policy</a>
          <a href="#" className="footer-link">Terms of Service</a>
          <a href="#" className="footer-link">Contact Us</a>
          <a href="#" className="footer-link">Help Center</a>
        </div>

        <p style={{ fontSize:12, color:'rgba(255,255,255,0.18)', marginTop:20 }}>
          © 2025 WorkBazar Technologies Pvt. Ltd. · Made with ❤️ for India
        </p>
      </footer>

    </div>
  );
}
