// src/App.js

import React from 'react';
import './App.css'; // This imports all your styles
import WalletAnalyzer from './WalletAnalyzer'; // Optional: your finance logic

function App() {
  return (
    <>
      <header className="header">
        <img src="https://placehold.co/120x48?text=Logo" alt="Logo" className="logo" />
        <nav className="nav-links">
          <a href="#">Current Data</a>
          <a href="#email-signup-section">Email List</a>
          <a href="#">Finances</a>
          <a href="#">Donate</a>
        </nav>
      </header>

      <section id="hero" className="hero-section">
        <div className="parallax-bg"></div>
        <div className="hero-content">
          <h1>Climate Transparency Initiative</h1>
          <p>Shining a light on real-time climate change data. Accessible, transparent, global.</p>
          <a src="https://mhacks2025website.onrender.com/" className="hero-btn">Learn More</a>
        </div>
      </section>

      {/* Anywhere else in your layout, add your finance dashboard/forms in JSX: */}
      <WalletAnalyzer />
    </>
  );
}

export default App;