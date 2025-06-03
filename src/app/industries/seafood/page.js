'use client';

import './seafood.css';

const Seafood = () => {
  return (
    <div className="seafood-container">
      <div className="seafood-hero">
        <div className="seafood-hero-content">
          <h1>SEAFOOD PROCESSING (LATVIA)</h1>
          <p>Premium salmon processing with EU-certified quality standards.</p>
        </div>
      </div>

      <div className="seafood-content">
        <div className="content-section">
          <div className="text-content">
            <h2>EU-Certified Processing Facility</h2>
            <p>
              Our facility in Roja, Latvia handles fresh and frozen Norwegian salmon with precision and
              care. As part of Procedo, our seafood processing arm, we deliver a wide range of
              value-added products that meet strict EU food safety regulations.
            </p>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Product Offerings</h2>
            <ul>
              <li>Fresh and frozen salmon fillets</li>
              <li>Smoked salmon</li>
              <li>Custom seafood products for European markets</li>
            </ul>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>European Market Trust</h2>
            <p>
              Trusted by clients across Scandinavia and Europe, our operations emphasize consistency,
              hygiene, and freshness.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Seafood; 