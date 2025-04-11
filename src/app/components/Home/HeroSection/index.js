'use client';

import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">POWERING PROGRESS<br />ACROSS THE GLOBE</h1>
        <div className="watch-video">
          <button className="video-btn">
            WATCH VIDEO <span className="video-icon">▶</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 