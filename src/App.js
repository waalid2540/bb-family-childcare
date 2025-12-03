import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Pricing from './components/Pricing';
import Contact from './components/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <>
            <Hero setCurrentPage={setCurrentPage} />
            <About />
            <Programs />
          </>
        );
      case 'about':
        return <About />;
      case 'programs':
        return <Programs />;
      case 'pricing':
        return <Pricing setCurrentPage={setCurrentPage} />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="App">
      <Navbar setCurrentPage={setCurrentPage} currentPage={currentPage} />
      {renderPage()}
      <footer className="footer">
        <p>🍂 &copy; 2025 B AND B FAMILY CHILDCARE 🍁 All rights reserved. 🧸</p>
      </footer>
    </div>
  );
}

export default App;
