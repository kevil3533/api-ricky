import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="luxury-header">
      <nav className="top-nav">
        <div className="brand-logo">R&M <span className="gold-text">PREMIUM</span></div>
        <div className="nav-group">
          <span className="nav-item">ARCHIVE</span>
          <span className="nav-item">EPISODES</span>
          <button className="luxury-btn">GET ACCESS</button>
        </div>
      </nav>
      <div className="hero-content">
        <p className="subtitle">EXCLUSIVE ACCESS TO THE MULTIVERSE</p>
        <h1 className="hero-title">THE <span className="outline-text">ULTIMATE</span> API</h1>
      </div>
    </header>
  );
};

export default Header;