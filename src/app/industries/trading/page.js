'use client';

import './trading.css';

const Trading = () => {
  return (
    <div className="trading-container">
      <div className="trading-hero">
        <div className="trading-hero-content">
          <h1>TRADING</h1>
          <p>Global commodity trading with a focus on quality and sustainability.</p>
        </div>
      </div>

      <div className="trading-content">
        <div className="content-section">
          <div className="text-content">
            <h2>Sennya FZO - Dubai</h2>
            <p>
              Sennya FZO, based in Dubai, is the flagship trading arm of the group. From cocoa and
              coffee to seafood and pharmaceuticals, we connect global buyers with high-demand
              commodities sourced from trusted producers.
            </p>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Core Products</h2>
            <ul>
              <li>Cocoa beans (conventional & organic)</li>
              <li>Coffee (specialty-grade)</li>
              <li>Seafood (sustainably harvested)</li>
              <li>Pharmaceuticals (WHO-GMP certified)</li>
            </ul>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Global Network</h2>
            <p>
              Our robust network spans Africa, Asia, and Europe—delivering efficient, transparent trade
              solutions with full traceability. We ensure that every transaction meets the highest
              standards of quality and sustainability.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trading; 