import React from 'react';
import './Hero.css';

function Hero({ setCurrentPage }) {
  return (
    <div className="hero">
      {/* Floating fall characters */}
      <div className="floating-characters">
        <span className="float-char char-1">🍂</span>
        <span className="float-char char-2">🍁</span>
        <span className="float-char char-3">🎃</span>
        <span className="float-char char-4">🧸</span>
        <span className="float-char char-5">🌻</span>
        <span className="float-char char-6">🍎</span>
        <span className="float-char char-7">🍂</span>
        <span className="float-char char-8">🌰</span>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">Welcome to Our Home! 🍂</h1>
        <h2 className="hero-name">B AND B FAMILY CHILDCARE</h2>
        <p className="hero-subtitle">
          A warm, loving home away from home where your children are family 🧸🍁
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>Enroll Now 🎃</button>
          <button className="btn btn-secondary" onClick={() => setCurrentPage('about')}>Learn More</button>
        </div>
      </div>
      <div className="hero-features">
        <div className="feature-card">
          <div className="feature-icon">🏡</div>
          <h3>Safe Environment</h3>
          <p>Licensed facility with secure premises 🍂</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🧸</div>
          <h3>Caring Staff</h3>
          <p>Experienced and loving caregivers 🍁</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌻</div>
          <h3>Flexible Hours</h3>
          <p>Convenient scheduling for families 🎃</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
