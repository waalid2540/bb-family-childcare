import React from 'react';
import './Pricing.css';

function Pricing({ setCurrentPage }) {
  const pricingPlans = [
    {
      title: '🌟 Daily Rate',
      price: '$45/day',
      description: 'Great for part-time care',
      features: [
        '☀️ Full day care',
        '🍎 Meals & snacks included',
        '🎈 Activities & playtime',
        '🚗 Flexible drop-off/pick-up'
      ],
      popular: true
    },
    {
      title: '🧸 Weekly Rate',
      price: 'Contact Us',
      description: 'Best value for regular care',
      features: [
        '📅 Monday - Friday care',
        '🍽️ All meals included',
        '📋 Structured daily routine',
        '⭐ Priority booking'
      ]
    },
    {
      title: '🏠 Monthly Rate',
      price: 'Contact Us',
      description: 'Most affordable option',
      features: [
        '📆 Full month coverage',
        '🍎 All meals included',
        '🎯 Flexible scheduling',
        '💕 Best value for families'
      ]
    }
  ];

  return (
    <div className="pricing section">
      <h2>Our Pricing 🍁</h2>
      <p className="pricing-subtitle">Affordable, flexible childcare options for your family 🧸🍂</p>

      <div className="pricing-grid">
        {pricingPlans.map((plan, index) => (
          <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
            {plan.popular && <div className="popular-badge">Most Popular</div>}
            <h3>{plan.title}</h3>
            <div className="price">{plan.price}</div>
            <p className="plan-description">{plan.description}</p>
            <ul className="features-list">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <button className="btn btn-primary" onClick={() => setCurrentPage('contact')}>Contact Us</button>
          </div>
        ))}
      </div>

      <div className="pricing-notes">
        <h3>Additional Information 📋</h3>
        <div className="notes-grid">
          <div className="note-item">
            <h4>👫 Sibling Discount</h4>
            <p>Ask about our special rates for multiple children</p>
          </div>
          <div className="note-item">
            <h4>🎂 Age Groups</h4>
            <p>Pricing may vary by age - contact us for details</p>
          </div>
          <div className="note-item">
            <h4>💳 Payment Options</h4>
            <p>We accept cash, check, and digital payments</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
