import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  .la-root * { box-sizing: border-box; margin: 0; padding: 0; }
  .la-root {
    font-family: 'DM Sans', sans-serif;
    background: #FFFDF9;
    color: #2C2420;
    --rose: #C4736A;
    --rose-light: #F5E8E6;
    --mauve: #8B7B9E;
    --mauve-light: #EDE8F3;
    --sage: #7A9E8A;
    --sage-light: #E8F2EC;
    --cream: #FAF7F2;
    --warm-white: #FFFDF9;
    --text-dark: #2C2420;
    --text-mid: #6B5C58;
    --text-light: #A89490;
    --gold: #C4A25A;
  }

  .la-hero {
    min-height: 640px; display: flex; align-items: center;
    background: linear-gradient(135deg, #E8F4F8 0%, #F0E8F8 40%, #F8F0E8 100%);
    background-image: url('/international-womens-mental-health-day-260nw-2601014475.webp');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    position: relative; overflow: hidden; padding: 80px 40px;
  }
  .la-hero::before {
    content: ''; position: absolute; top: -120px; right: -80px;
    width: 560px; height: 560px; border-radius: 50%;
    background: radial-gradient(circle, rgba(196,115,106,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .la-hero::after {
    content: ''; position: absolute; bottom: -80px; left: 30%;
    width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(139,123,158,0.1) 0%, transparent 70%);
    pointer-events: none;
  }
  .la-hero-inner {
    max-width: 1100px; margin: 0 auto; width: 100%;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 60px; align-items: center; position: relative; z-index: 1;
  }
  .la-hero-content {
    background: rgba(255, 253, 249, 0.25);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 24px;
    padding: 40px;
    box-shadow: 0 8px 32px rgba(196, 115, 106, 0.05);
  }
  .la-hero-badge {
    display: inline-flex; align-items: center; gap: 6px; background: white;
    border: 0.5px solid rgba(196,115,106,0.3); border-radius: 100px;
    padding: 6px 14px; font-size: 12px; color: #C4736A;
    margin-bottom: 24px; letter-spacing: 0.04em;
  }
  .la-hero-badge::before {
    content: ''; width: 6px; height: 6px; border-radius: 50%; background: #C4736A;
  }
  .la-hero h1 {
    font-family: 'Cormorant Garamond', serif; font-size: 64px;
    line-height: 1.08; font-weight: 300; color: #2C2420; margin-bottom: 20px;
  }
  .la-hero h1 em { font-style: italic; color: #C4736A; }
  .la-hero p {
    font-size: 16px; line-height: 1.7; color: #6B5C58;
    margin-bottom: 36px; max-width: 420px;
  }
  .la-hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }

  .la-btn-primary {
    background: #C4736A; color: #fff0ee; border: none; padding: 14px 32px;
    border-radius: 100px; font-family: 'DM Sans', sans-serif; font-size: 14px;
    font-weight: 500; cursor: pointer; transition: all 0.2s; letter-spacing: 0.01em;
  }
  .la-btn-primary:hover { background: #B5625A; transform: translateY(-1px); }
  .la-btn-outline {
    background: rgba(139,123,158,0.08); color: #8B7B9E;
    border: 1.5px solid #8B7B9E; padding: 14px 32px; border-radius: 100px;
    font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
    cursor: pointer; transition: all 0.2s; letter-spacing: 0.01em;
  }
  .la-btn-outline:hover { background: rgba(139,123,158,0.15); color: #6a5a80; }

  .la-hero-visual { display: flex; flex-direction: column; gap: 12px; }
  .la-stat-float {
    background: white; border: 0.5px solid rgba(196,115,106,0.15);
    border-radius: 16px; padding: 16px 20px; display: flex;
    align-items: center; gap: 14px; box-shadow: 0 4px 24px rgba(196,115,106,0.08);
  }
  .la-stat-float:nth-child(2) { margin-left: 40px; }
  .la-stat-float:nth-child(3) { margin-left: 20px; }
  .la-stat-icon {
    width: 40px; height: 40px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .la-stat-label {
    font-size: 11px; color: #A89490; text-transform: uppercase;
    letter-spacing: 0.06em; margin-bottom: 2px;
  }
  .la-stat-value {
    font-family: 'Cormorant Garamond', serif; font-size: 22px;
    font-weight: 600; color: #2C2420;
  }

  .la-trust-bar {
    background: #2C2420; padding: 24px 40px;
    display: flex; align-items: center; justify-content: center;
    gap: 48px; flex-wrap: wrap;
  }
  .la-trust-item { display: flex; align-items: center; gap: 8px; }
  .la-trust-num {
    font-family: 'Cormorant Garamond', serif; font-size: 28px;
    font-weight: 600; color: #C4736A;
  }
  .la-trust-label {
    font-size: 12px; color: rgba(255,255,255,0.6);
    letter-spacing: 0.04em; text-transform: uppercase;
  }
  .la-trust-sep { width: 0.5px; height: 32px; background: rgba(255,255,255,0.15); }

  .la-section { padding: 80px 40px; }
  .la-section-label {
    font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
    color: #C4736A; margin-bottom: 12px;
  }
  .la-section-title {
    font-family: 'Cormorant Garamond', serif; font-size: 44px;
    font-weight: 300; color: #2C2420; margin-bottom: 48px;
  }
  .la-section-title em { font-style: italic; color: #8B7B9E; }
  .la-centered { text-align: center; }

  .la-conditions-grid {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px;
  }
  .la-condition-card {
    background: white; border: 0.5px solid rgba(196,115,106,0.15);
    border-radius: 16px; padding: 24px 20px; cursor: pointer;
    transition: all 0.25s; text-align: left; position: relative; overflow: hidden;
  }
  .la-condition-card::before {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
    background: #C4736A; transform: scaleX(0); transform-origin: left; transition: transform 0.3s;
  }
  .la-condition-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(196,115,106,0.12); }
  .la-condition-card:hover::before { transform: scaleX(1); }
  .la-cond-icon-wrap {
    width: 48px; height: 48px; border-radius: 14px;
    margin-bottom: 14px; display: flex; align-items: center; justify-content: center;
  }
  .la-cond-name {
    font-family: 'Cormorant Garamond', serif; font-size: 18px;
    font-weight: 600; color: #2C2420; margin-bottom: 4px;
  }
  .la-cond-desc { font-size: 12px; color: #A89490; letter-spacing: 0.02em; }
  .la-cond-arrow {
    position: absolute; top: 20px; right: 20px; font-size: 14px;
    color: #C4736A; opacity: 0; transform: translateX(-4px); transition: all 0.2s;
  }
  .la-condition-card:hover .la-cond-arrow { opacity: 1; transform: translateX(0); }

  .la-how-grid {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px;
  }
    
  .la-how-card {
    position: relative; padding: 32px 28px; background: white;
    border: 0.5px solid rgba(196,115,106,0.15); border-radius: 20px;
  }
  .la-how-num {
    font-family: 'Cormorant Garamond', serif; font-size: 72px; font-weight: 300;
    color: #F5E8E6; position: absolute; top: 12px; right: 20px; line-height: 1;
  }
  .la-how-step-label {
    font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
    color: #C4736A; margin-bottom: 10px;
  }
  .la-how-title {
    font-family: 'Cormorant Garamond', serif; font-size: 26px;
    font-weight: 600; color: #2C2420; margin-bottom: 10px;
  }
  .la-how-desc { font-size: 14px; line-height: 1.7; color: #6B5C58; }

  .la-testi-section { background: #2C2420; padding: 80px 40px; }
  .la-testi-grid {
    max-width: 1100px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
  }
  .la-testi-card {
    background: rgba(255,255,255,0.05);
    border: 0.5px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 28px;
  }
  .la-testi-stars { color: #C4A25A; font-size: 14px; margin-bottom: 14px; letter-spacing: 2px; }
  .la-testi-quote {
    font-family: 'Cormorant Garamond', serif; font-size: 18px; font-style: italic;
    font-weight: 300; line-height: 1.6; color: rgba(255,255,255,0.85); margin-bottom: 20px;
  }
  .la-testi-author { display: flex; align-items: center; gap: 10px; }
  .la-testi-avatar {
    width: 36px; height: 36px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
  }
  .la-testi-name { font-size: 13px; font-weight: 500; color: white; }
  .la-testi-tag { font-size: 11px; color: rgba(255,255,255,0.45); margin-top: 2px; }

  .la-newsletter { padding: 80px 40px; background: linear-gradient(135deg, #FAF2F1 0%, #F5EDF8 100%); text-align: center; }
  .la-email-form { display: flex; gap: 8px; max-width: 440px; margin: 0 auto; }
  .la-email-input {
    flex: 1; padding: 14px 20px; border: 0.5px solid rgba(196,115,106,0.3);
    border-radius: 100px; background: white; font-family: 'DM Sans', sans-serif;
    font-size: 14px; color: #2C2420; outline: none;
  }
  .la-email-input:focus { border-color: #C4736A; }
  .la-email-btn {
    background: #C4736A; color: white; border: none; padding: 14px 28px;
    border-radius: 100px; font-family: 'DM Sans', sans-serif; font-size: 14px;
    font-weight: 500; cursor: pointer; transition: background 0.2s;
  }
  .la-email-btn:hover { background: #B5625A; }

  @media (max-width: 768px) {
    .la-hero-inner { grid-template-columns: 1fr; }
    .la-hero-visual { display: none; }
    .la-conditions-grid { grid-template-columns: repeat(2, 1fr); }
    .la-how-grid, .la-testi-grid { grid-template-columns: 1fr; }
    .la-trust-bar { gap: 24px; }
    .la-trust-sep { display: none; }
    .la-hero h1 { font-size: 44px; }
    .la-nav { padding: 16px 20px; }
    .la-nav-links { display: none; }
    .la-section { padding: 60px 20px; }
  }
`;

const MoonSVG = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="14" cy="14" r="13" fill="#EDE8F3" stroke="#8B7B9E" strokeWidth="0.5" />
    <path d="M18 6.5C13.5 7.5 10.5 11.5 11 16C11.5 20.5 15.5 23.5 20 23C16.5 24.5 12 24 8.5 21C4.5 17.5 4 11.5 7.5 7.5C10.5 4 15 3.5 18 6.5Z" fill="#8B7B9E" opacity="0.9" />
    <circle cx="19" cy="9" r="1.2" fill="#C4736A" opacity="0.6" />
    <circle cx="17" cy="18" r="0.8" fill="#8B7B9E" opacity="0.4" />
    <circle cx="21" cy="15" r="0.6" fill="#8B7B9E" opacity="0.3" />
  </svg>
);

const conditions = [
  {
    name: "PCOS", desc: "Polycystic Ovary Syndrome", bg: "#FFF0EF",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" fill="#F5C4B3" opacity="0.4"/><circle cx="14" cy="11" r="4" fill="#C4736A" opacity="0.8"/><path d="M10 17C10 17 11 21 14 21C17 21 18 17 18 17" stroke="#C4736A" strokeWidth="1.5" strokeLinecap="round"/><circle cx="19" cy="8" r="2" fill="#C4736A" opacity="0.4"/><circle cx="9" cy="9" r="1.5" fill="#C4736A" opacity="0.3"/></svg>,
  },
  {
    name: "Hypothyroidism", desc: "Low thyroid function", bg: "#EDE8F3",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><ellipse cx="14" cy="16" rx="7" ry="5" fill="#8B7B9E" opacity="0.2" stroke="#8B7B9E" strokeWidth="1"/><path d="M10 16C10 13.5 11.5 11 14 11C16.5 11 18 13.5 18 16" stroke="#8B7B9E" strokeWidth="1.5" fill="none"/><circle cx="14" cy="10" r="2" fill="#8B7B9E" opacity="0.6"/><path d="M7 10L5 8M21 10L23 8M14 8V6" stroke="#8B7B9E" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/></svg>,
  },
  {
    name: "Endometriosis", desc: "Tissue growth disorder", bg: "#FFF0F5",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 6C10 6 7 9 7 13C7 17 10 19 14 20C18 19 21 17 21 13C21 9 18 6 14 6Z" fill="#ED93B1" opacity="0.3" stroke="#D4537E" strokeWidth="1"/><circle cx="11" cy="13" r="1.5" fill="#D4537E" opacity="0.7"/><circle cx="17" cy="13" r="1.5" fill="#D4537E" opacity="0.7"/><circle cx="14" cy="16" r="1" fill="#D4537E" opacity="0.5"/><path d="M14 20V23" stroke="#D4537E" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/></svg>,
  },
  {
    name: "Menopause", desc: "Life stage transition", bg: "#F5F0FF",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="9" fill="#AFA9EC" opacity="0.2" stroke="#7F77DD" strokeWidth="0.8"/><path d="M10 12C10 12 10 8 14 8C18 8 18 12 18 12" stroke="#7F77DD" strokeWidth="1.5" fill="none" strokeLinecap="round"/><path d="M8 15C11 17 17 17 20 15" stroke="#7F77DD" strokeWidth="1.2" fill="none" strokeLinecap="round"/><circle cx="14" cy="20" r="2" fill="#7F77DD" opacity="0.4"/></svg>,
  },
  {
    name: "PMS / PMDD", desc: "Menstrual cycle disorders", bg: "#FFF0EF",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 5L16 10H22L17 13.5L19 19L14 15.5L9 19L11 13.5L6 10H12L14 5Z" fill="#C4736A" opacity="0.25" stroke="#C4736A" strokeWidth="1" strokeLinejoin="round"/><circle cx="14" cy="13" r="2.5" fill="#C4736A" opacity="0.6"/></svg>,
  },
  {
    name: "Hashimoto's", desc: "Autoimmune thyroid disease", bg: "#E8F2EC",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><ellipse cx="14" cy="15" rx="7" ry="5.5" fill="#5DCAA5" opacity="0.2" stroke="#1D9E75" strokeWidth="1"/><path d="M14 9V15" stroke="#1D9E75" strokeWidth="1.5" strokeLinecap="round"/><circle cx="14" cy="9" r="2" fill="#1D9E75" opacity="0.6"/><path d="M9 12C9 12 9 9 12 8" stroke="#1D9E75" strokeWidth="1" strokeLinecap="round" opacity="0.5"/><path d="M19 12C19 12 19 9 16 8" stroke="#1D9E75" strokeWidth="1" strokeLinecap="round" opacity="0.5"/></svg>,
  },
  {
    name: "Fibroids", desc: "Benign uterine growths", bg: "#FFF5E6",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><ellipse cx="14" cy="16" rx="6" ry="5" fill="#EF9F27" opacity="0.25" stroke="#BA7517" strokeWidth="1"/><ellipse cx="14" cy="16" rx="3" ry="2.5" fill="#BA7517" opacity="0.5"/><path d="M14 11V7" stroke="#BA7517" strokeWidth="1.5" strokeLinecap="round"/><path d="M11 12L8 9M17 12L20 9" stroke="#BA7517" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/></svg>,
  },
  {
    name: "Adrenal Fatigue", desc: "Adrenal exhaustion", bg: "#EDE8F3",
    icon: <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 6L14 22" stroke="#8B7B9E" strokeWidth="1.5" strokeLinecap="round"/><path d="M14 6C14 6 10 8 10 12C10 16 14 17 14 17" fill="#8B7B9E" opacity="0.2"/><path d="M14 6C14 6 18 8 18 12C18 16 14 17 14 17" fill="#8B7B9E" opacity="0.15"/><circle cx="14" cy="22" r="2" fill="#8B7B9E" opacity="0.5"/><path d="M9 19L19 19" stroke="#8B7B9E" strokeWidth="1" strokeLinecap="round" opacity="0.4"/></svg>,
  },
];

const testimonials = [
  { name: "Sarah M.", tag: "Living with PCOS", avatarBg: "#F5C4B3", avatarColor: "#C4736A", quote: "Lunar Armonia helped me understand my PCOS like never before. I finally feel in control of my health." },
  { name: "Maria L.", tag: "Hashimoto's warrior", avatarBg: "#CECBF6", avatarColor: "#7F77DD", quote: "The symptom checker is incredibly accurate. It saved me months of uncertainty and countless doctor visits." },
  { name: "Jessica T.", tag: "Menopause journey", avatarBg: "#9FE1CB", avatarColor: "#1D9E75", quote: "Finally a platform truly designed for women's hormonal health. The AI chat feature is a game changer." },
];

export default function LunarArmonia() {
  const [email, setEmail] = useState("");

  return (
    <div className="la-root">
      <style>{styles}</style>

      {/* Hero */}
      <section className="la-hero">
        <div className="la-hero-inner">
          <div className="la-hero-content">
            <div className="la-hero-badge">Science-backed hormonal health</div>
            <h1>Know Your<br /><em>Hormones,</em><br />Own Your Health</h1>
            <p>Personalized insights into your hormonal wellness — from PCOS to menopause, understand what your body is telling you.</p>
            <div className="la-hero-btns">
              <button className="la-btn-primary">Start your journey</button>
              <button className="la-btn-outline">Try AI Chat →</button>
            </div>
          </div>
          <div className="la-hero-visual">
            <div className="la-stat-float">
              <div className="la-stat-icon" style={{ background: "#F5E8E6" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="8" r="4" fill="#C4736A" opacity="0.8"/><ellipse cx="11" cy="17" rx="6" ry="3" fill="#C4736A" opacity="0.3"/><circle cx="16" cy="5" r="1.5" fill="#C4736A" opacity="0.5"/><circle cx="7" cy="4" r="1" fill="#C4736A" opacity="0.4"/></svg>
              </div>
              <div><div className="la-stat-label">Women supported</div><div className="la-stat-value">50,000+</div></div>
            </div>
            <div className="la-stat-float">
              <div className="la-stat-icon" style={{ background: "#EDE8F3" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 3C8 3 6 5 6 8C6 11 8 12 11 13C14 12 16 11 16 8C16 5 14 3 11 3Z" fill="#8B7B9E" opacity="0.7"/><path d="M8 13L6 19M14 13L16 19" stroke="#8B7B9E" strokeWidth="1.5" strokeLinecap="round"/><path d="M6 19H16" stroke="#8B7B9E" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </div>
              <div><div className="la-stat-label">Conditions tracked</div><div className="la-stat-value">8 Conditions</div></div>
            </div>
            <div className="la-stat-float">
              <div className="la-stat-icon" style={{ background: "#E8F2EC" }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" fill="#7A9E8A" opacity="0.2" stroke="#7A9E8A" strokeWidth="1"/><path d="M7 11L10 14L15 8" stroke="#7A9E8A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div><div className="la-stat-label">Content quality</div><div className="la-stat-value">Medically reviewed</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="la-trust-bar">
        <div className="la-trust-item"><div className="la-trust-num">50K+</div><div className="la-trust-label">Women supported</div></div>
        <div className="la-trust-sep" />
        <div className="la-trust-item"><div className="la-trust-num">8+</div><div className="la-trust-label">Conditions covered</div></div>
        <div className="la-trust-sep" />
        <div className="la-trust-item"><div className="la-trust-num">100%</div><div className="la-trust-label">Evidence-based</div></div>
        <div className="la-trust-sep" />
        <div className="la-trust-item"><div className="la-trust-num">✓</div><div className="la-trust-label">Medically reviewed</div></div>
      </div>

      {/* Conditions */}
      <section className="la-section" style={{ background: "#FAF7F2" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p className="la-section-label la-centered">What we cover</p>
          <h2 className="la-section-title la-centered">Conditions <em>We Understand</em></h2>
          <div className="la-conditions-grid">
            {conditions.map((c) => (
              <div key={c.name} className="la-condition-card">
                <div className="la-cond-icon-wrap" style={{ background: c.bg }}>{c.icon}</div>
                <div className="la-cond-arrow">→</div>
                <div className="la-cond-name">{c.name}</div>
                <div className="la-cond-desc">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="la-section" style={{ background: "#FFFDF9" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p className="la-section-label la-centered">Simple process</p>
          <h2 className="la-section-title la-centered">How It <em>Works</em></h2>
          <div className="la-how-grid">
            {[
              { n: "1", label: "Step one", title: "Assess", desc: "Answer guided questions about your symptoms and health history — takes less than 5 minutes." },
              { n: "2", label: "Step two", title: "Learn", desc: "Receive personalized, science-backed insights into your hormonal health and what your symptoms may indicate." },
              { n: "3", label: "Step three", title: "Act", desc: "Follow evidence-based recommendations, track your progress, and connect with specialists when needed." },
            ].map((s) => (
              <div key={s.n} className="la-how-card">
                <div className="la-how-num">{s.n}</div>
                <div className="la-how-step-label">{s.label}</div>
                <div className="la-how-title">{s.title}</div>
                <p className="la-how-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="la-testi-section">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p className="la-section-label la-centered">Real stories</p>
          <h2 className="la-section-title la-centered" style={{ color: "white" }}>
            What Women <em style={{ color: "#C4736A" }}>Say</em>
          </h2>
          <div className="la-testi-grid">
            {testimonials.map((t) => (
              <div key={t.name} className="la-testi-card">
                <div className="la-testi-stars">★★★★★</div>
                <p className="la-testi-quote">"{t.quote}"</p>
                <div className="la-testi-author">
                  <div className="la-testi-avatar" style={{ background: t.avatarBg }}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="7" r="4" fill={t.avatarColor} opacity="0.8"/>
                      <ellipse cx="10" cy="16" rx="6" ry="3" fill={t.avatarColor} opacity="0.5"/>
                    </svg>
                  </div>
                  <div>
                    <div className="la-testi-name">{t.name}</div>
                    <div className="la-testi-tag">{t.tag}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="la-newsletter">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p className="la-section-label la-centered">Stay connected</p>
          <h2 className="la-section-title" style={{ marginBottom: 12 }}>Stay <em>Updated</em></h2>
          <p style={{ color: "#6B5C58", fontSize: 15, marginBottom: 36 }}>
            Subscribe to get personalized hormonal health tips delivered to your inbox.
          </p>
          <div className="la-email-form">
            <input
              className="la-email-input"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="la-email-btn">Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}