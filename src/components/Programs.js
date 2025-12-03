import React from 'react';
import './Programs.css';

function Programs() {
  const programs = [
    {
      title: '👶 Infants',
      age: '6 weeks - 12 months',
      icon: '🍼',
      description: 'Gentle care and safe supervision for your littlest ones in a loving environment. 💕',
      features: ['🍼 Bottle feeding', '👶 Diaper changing', '😴 Nap time supervision', '🧸 Safe play area']
    },
    {
      title: '🧸 Toddlers',
      age: '1 - 2 years',
      icon: '🐻',
      description: 'Active supervision and care while your toddler explores and plays safely. 🌟',
      features: ['🍎 Meals & snacks', '🚽 Potty training support', '🎈 Playtime activities', '😴 Rest time']
    },
    {
      title: '🎨 Preschool Age',
      age: '3 - 4 years',
      icon: '🌈',
      description: 'Reliable childcare for preschool-aged children in a fun, safe environment. 🎉',
      features: ['👫 Group play', '🖍️ Arts & crafts', '🌳 Outdoor activities', '📋 Structured routine']
    },
    {
      title: '📚 School Age',
      age: '5+ years',
      icon: '⭐',
      description: 'Before and after school care with homework time and recreational activities. 🎒',
      features: ['📝 Homework supervision', '🍪 Snack time', '🎮 Games & activities', '🚗 Pick-up/drop-off available']
    }
  ];

  return (
    <div className="programs section">
      <h2>Our Programs 🍂</h2>
      <p className="programs-subtitle">Fun and safe care for every age! 🎃🍁</p>
      <div className="programs-grid">
        {programs.map((program, index) => (
          <div key={index} className="program-card">
            <h3>{program.title}</h3>
            <p className="program-age">{program.age}</p>
            <p className="program-description">{program.description}</p>
            <ul className="program-features">
              {program.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Programs;
