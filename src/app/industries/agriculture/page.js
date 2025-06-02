'use client';

import Image from 'next/image';
import './page.css';

const AgriculturePage = () => {
  return (
    <div className="industry-page">
      {/* Hero Section */}
      <div className="industry-hero">
        <Image
          src="/images/cocoa.jpg"
          alt="Agriculture"
          width={1920}
          height={600}
          className="hero-image"
          priority
        />
        <div className="hero-overlay">
          <h1>Agriculture</h1>
        </div>
      </div>

      {/* Company Info Section */}
      <div className="company-info">
        <div className="container">
          <h2>Indian Ocean Imports & Exports (Pvt) Ltd – Sierra Leone</h2>
          <div className="info-grid">
            <div className="info-item">
              <h3>Industry</h3>
              <p>Agriculture & Fisheries</p>
            </div>
            <div className="info-item">
              <h3>Locations</h3>
              <p>Sierra Leone | Russia | Malaysia | Dubai</p>
            </div>
            <div className="info-item">
              <h3>Specialties</h3>
              <p>Cocoa Farming | Cocoa Trading | Fisheries</p>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <div className="overview-section">
        <div className="container">
          <h2>Overview</h2>
          <p>
            Indian Ocean Imports & Exports (Pvt) Ltd – Sierra Leone operates at the forefront of agriculture, and fisheries across multiple international markets, including Sierra Leone, Russia, Malaysia, and Dubai. As a strategic subsidiary of the Indian Ocean Group, the company is committed to sustainable and ethical practices in all its endeavors.
          </p>
        </div>
      </div>

      {/* Focus Areas Section */}
      <div className="focus-areas">
        <div className="container">
          <h2>Our Focus</h2>

          <div className="focus-grid">
            <div className="focus-item">
              <h3>Cocoa Farming & Trading</h3>
              <p>
                We are deeply involved in sustainable cocoa cultivation and export. Our approach combines traditional farming methods with modern agricultural practices to ensure high-quality yields while preserving the environment and supporting local farming communities.
              </p>
            </div>

            {/*<div className="focus-item">*/}
            {/*  <h3>Mining Operations</h3>*/}
            {/*  <p>*/}
            {/*    Our mining division is focused on responsible mineral extraction. We prioritize environmental stewardship, worker safety, and regulatory compliance to ensure that our operations contribute positively to both the economy and the environment.*/}
            {/*  </p>*/}
            {/*</div>*/}

            <div className="focus-item">
              <h3>Fisheries Management</h3>
              <p>
                We manage and support responsible fishing practices to help maintain ecological balance and ensure long-term viability of marine resources. Our operations support local fishermen and aim to uplift coastal communities through sustainable livelihood programs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Commitment Section */}
      <div className="commitment-section">
        <div className="container">
          <h2>Our Commitment</h2>
          <p>
            At Indian Ocean Imports & Exports (Pvt) Ltd, Sierra Leone, we are committed to driving
            sustainable development, ethical trade practices, and environmentally responsible resource
            management. Our initiatives contribute meaningfully to strengthening regional economies
            and uplifting livelihoods in the communities we serve.          </p>
        </div>
      </div>
    </div>
  );
};

export default AgriculturePage;
