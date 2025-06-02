'use client';

import Link from 'next/link';
import './AboutSection.css';
import '../common.css';
import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-grid">
          <div className="about-content">
            <h3 className="about-subtitle">WHO WE ARE</h3>
            <h2 className="about-title">
              Beyond
              Trade
            </h2>
            <h2 className="about-title">
              <span>Driven by Vision</span>
            </h2>
            <p className="about-text">
              Ocean Imports & Exports (Pvt) Ltd is a diversified global trading company with a reputation
              for excellence across multiple sectors, including pharmaceuticals, seafood processing, and
              sustainable agriculture. With operations spanning international borders, we are committed to
              delivering high-quality products while driving innovation and growth in every industry we
              serve.            </p>
            <div className="explore-more">
              <Link href="/about-us" className="about-explore-btn">
                Explore More <Image width={16} height={16} alt="arrow" className="arrow" src="/icons/arrow.svg"/>
                {/*<span className="arrow">→</span>*/}
              </Link>
            </div>
          </div>
          <div className="feature-container">
            <div className="about-features">
              <div className="feature-item" style={{borderRight:"1px solid rgb(0,0,0,0.1)"}}>
                <div className="feature-icon">
                  <img src="/icons/idea.svg" alt="Innovation" />
                </div>
                <h3 className="feature-title">Innovation</h3>
                <p className="feature-text">We embrace forward-thinking ideas and technologies
                  to lead in diverse industries with smart, sustainable solutions.
                </p>
              </div>
              <div className="feature-item" style={{borderRight:"1px solid rgb(0,0,0,0.1)"}}>
                <div className="feature-icon">
                  <img src="/icons/excellence.svg" alt="Excellence" />
                </div>
                <h3 className="feature-title">Excellence</h3>
                <p className="feature-text">Quality is at the core of everything we do
                  from products to services ensuring trust and global standards.
                </p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <img src="/icons/ecologic.svg" alt="Sustainability" />
                </div>
                <h3 className="feature-title">Sustainability</h3>
                <p className="feature-text">Our commitment to eco-friendly practices
                  helps protect the planet while empowering local communities.</p>
              </div>
            </div>
            <div className="world-map">
              <img src="/images/map3.png" alt="Global Presence" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection; 