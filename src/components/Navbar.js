import React, { useState } from 'react';
import './Navbar.css';

function Navbar({ setCurrentPage, currentPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
  };

  const toggleMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1
          className="navbar-logo"
          onClick={() => handleNavClick('home')}
          onTouchEnd={() => handleNavClick('home')}
        >
          B&B CHILDCARE
        </h1>

        {/* Hamburger menu button */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          onTouchEnd={toggleMenu}
          type="button"
          aria-label="Toggle menu"
        >
          {menuOpen ? 'X' : '='}
        </button>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => handleNavClick('home')}
              onTouchEnd={() => handleNavClick('home')}
            >
              Home
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => handleNavClick('about')}
              onTouchEnd={() => handleNavClick('about')}
            >
              About
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentPage === 'programs' ? 'active' : ''}`}
              onClick={() => handleNavClick('programs')}
              onTouchEnd={() => handleNavClick('programs')}
            >
              Programs
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentPage === 'pricing' ? 'active' : ''}`}
              onClick={() => handleNavClick('pricing')}
              onTouchEnd={() => handleNavClick('pricing')}
            >
              Pricing
            </button>
          </li>
          <li className="nav-item">
            <button
              type="button"
              className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => handleNavClick('contact')}
              onTouchEnd={() => handleNavClick('contact')}
            >
              Contact
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
