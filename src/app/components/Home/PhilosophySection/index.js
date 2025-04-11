'use client';

import './PhilosophySection.css';
import '../common.css';

const PhilosophySection = () => {
  return (
    <section className="philosophy-section">
      <div className="container">
        <div className="philosophy-content">
          <div className="philosophy-content-container">
            <div className="philosophy-content-title">
              <h3 className="philosophy-subtitle">WHY INDIAN OCEAN?</h3>

            </div>
            <div className="philosophy-content-title">
            <h2 className="philosophy-title">OUR PHILOSOPHY</h2>
            </div>
          </div>

          <div className="philosophy-grid">
            <div className="philosophy-item">
              <div className="philosophy-icon">
                <img src="/icons/global-access.svg" alt="Global Presence" />
              </div>
              <h3 className="philosophy-item-title">Global Presence</h3>
            </div>
            <div className="philosophy-item">
              <div className="philosophy-icon">
                <img src="/icons/inspiration.svg" alt="Innovation Driven" />
              </div>
              <h3 className="philosophy-item-title">Innovation Driven</h3>
            </div>
            <div className="philosophy-item">
              <div className="philosophy-icon">
                <img src="/icons/green-innovation.svg" alt="Best Commercial Practices" />
              </div>
              <h3 className="philosophy-item-title">Best Commercial Practices</h3>
            </div>
            <div className="philosophy-item">
              <div className="philosophy-icon">
                <img src="/icons/users.svg" alt="Community Focused" />
              </div>
              <h3 className="philosophy-item-title">Community Focused</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection; 