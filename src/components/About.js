import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about section">
      <h2>About Our Family Home 🏡🍂</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Hi! We're B AND B FAMILY CHILDCARE, and we're so glad you're here! 🧸🍁
            We treat every child like our own - because in our home, they ARE family.
            Your little ones will get all the love, cuddles, and care they need in a
            warm, cozy home environment while you're away. 🏡
          </p>
          <p>
            Our home is a safe, clean, and comfortable space where kids can just be kids! 🎃
            We provide loving care, yummy meals 🍎, and lots of fun playtime 🌻. Parents tell us
            their children run to the door excited to come in - and that makes our hearts
            so happy! 🧸🍂
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-card">
            <h3>🍁 16</h3>
            <p>Max Capacity</p>
          </div>
          <div className="stat-card">
            <h3>🧸 Licensed</h3>
            <p>State & City Approved</p>
          </div>
          <div className="stat-card">
            <h3>🎃 2026</h3>
            <p>License Valid Through</p>
          </div>
        </div>

        <div className="licenses-section">
          <h3>Our Licenses & Certifications</h3>
          <div className="licenses-grid">
            <div className="license-card">
              <h4>State License</h4>
              <img src="/images/state-license.jpg" alt="Utah State Family Child Care License" />
              <p>License #F25-117972</p>
              <p>Expires: 06/30/2026</p>
            </div>
            <div className="license-card">
              <h4>Business License</h4>
              <img src="/images/business-license.jpg" alt="City of Taylorsville Business License" />
              <p>License #HOMEDC-35935-2025</p>
              <p>Expires: 04/30/2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
