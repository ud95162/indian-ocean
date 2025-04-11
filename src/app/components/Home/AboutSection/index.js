'use client';

import Link from 'next/link';
import './AboutSection.css';
import '../common.css';

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-grid">
          <div className="about-content">
            <h3 className="about-subtitle">WHO WE ARE</h3>
            <h2 className="about-title">
              Beyond<br />
              Trade<br />
              <span>Driven<br />by Vision</span>
            </h2>
            <p className="about-text">
              Indian Ocean (Private) Trading PLC is a diversified global trading company with a reputation for excellence in pharmaceuticals, seafood processing, and operating across borders and sectors.
            </p>
            <div className="explore-more">
              <Link href="/about-us" className="about-explore-btn">
                Explore More <span className="arrow">→</span>
              </Link>
            </div>
          </div>
          <div className="feature-container">
            <div className="about-features">
              <div className="feature-item" style={{borderRight:"1px solid rgb(0,0,0,0.2)"}}>
                <div className="feature-icon">
                  <img src="/icons/idea.svg" alt="Innovation" />
                </div>
                <h3 className="feature-title">Innovation</h3>
                <p className="feature-text">Lorem ipsum simply dummy text of the printing.</p>
              </div>
              <div className="feature-item"  style={{borderRight:"1px solid rgb(0,0,0,0.2)"}}>
                <div className="feature-icon">
                  <img src="/icons/excellence.svg" alt="Excellence" />
                </div>
                <h3 className="feature-title">Excellence</h3>
                <p className="feature-text">Lorem ipsum simply dummy text of the printing.</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <img src="/icons/ecologic.svg" alt="Sustainability" />
                </div>
                <h3 className="feature-title">Sustainability</h3>
                <p className="feature-text">Lorem ipsum simply dummy text of the printing.</p>
              </div>
            </div>
            <div className="world-map">
              <img src="/images/map.png" alt="Global Presence" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection; 