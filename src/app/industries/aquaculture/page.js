'use client';

import './aquaculture.css';

const Aquaculture = () => {
  return (
    <div className="aquaculture-container">
      <div className="aquaculture-hero">
        <div className="aquaculture-hero-content">
          <h1>AQUACULTURE</h1>
          <p>Sustainable shrimp farming with a commitment to quality and ecosystem health.</p>
        </div>
      </div>

      <div className="aquaculture-content">
        <div className="content-section">
          <div className="text-content">
            <h2>Procedo Aquaculture</h2>
            <p>
              At Procedo, our aquaculture operations are based in Chilaw, Sri Lanka, where we manage a state-of-the-art 38-acre shrimp farm producing two premium species. We utilize advanced farming techniques and strict biosecurity measures to ensure high-yield, export-grade production for both local and international markets.
            </p>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Species Farmed</h2>
            <div className="species-grid">
              <div className="species-card">
                <h3>Penaeus monodon</h3>
                <p>Black Tiger shrimp</p>
              </div>
              <div className="species-card">
                <h3>Litopenaeus vannamei</h3>
                <p>Whiteleg shrimp</p>
              </div>
            </div>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Our Focus</h2>
            <div className="focus-grid">
              <div className="focus-item">
                <h3>Responsible Practices</h3>
                <p>Implementing sustainable aquaculture practices that prioritize animal welfare and environmental protection.</p>
              </div>
              <div className="focus-item">
                <h3>Environmental Sustainability</h3>
                <p>Maintaining the health of coastal ecosystems through careful resource management and waste reduction.</p>
              </div>
              <div className="focus-item">
                <h3>Quality & Traceability</h3>
                <p>Ensuring high-quality, traceable seafood products that meet international standards.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Community Impact</h2>
            <p>
              By integrating modern farming with sustainability, we support not just the health of our shrimp stock, but also the coastal ecosystems and local communities we work within. Our operations create employment opportunities and contribute to the economic development of the region while maintaining the highest standards of environmental stewardship.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Aquaculture; 