'use client';

import './HeroSection.css';
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">POWERING PROGRESS</h1>
        <h1 className='light-header'>ACROSS THE GLOBE</h1>
        <div className="watch-video">
          <button className="video-btn">
            WATCH VIDEO
            <Image src="/icons/play.svg" className="video-icon" alt="play video" width={12} height={12} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 