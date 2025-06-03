'use client';

import './import-export.css';

const ImportExport = () => {
  return (
    <div className="import-export-container">
      <div className="import-export-hero">
        <div className="import-export-hero-content">
          <h1>IMPORT & EXPORT</h1>
          <p>Bridging global markets through reliable supply chain operations.</p>
        </div>
      </div>

      <div className="import-export-content">
        <div className="content-section">
          <div className="text-content">
            <h2>Global Trade Solutions</h2>
            <p>
              With a presence across strategic trade corridors, Indian Ocean Imports & Exports Ltd offers
              end-to-end import and export solutions. We manage sourcing, compliance, quality control,
              and logistics for our clients, ensuring seamless market access and delivery.
            </p>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Key Markets Served</h2>
            <div className="markets-grid">
              <div className="market-region">
                <h3>Africa</h3>
                <ul>
                  <li>Kenya</li>
                  <li>Ivory Coast</li>
                  <li>Sierra Leone</li>
                  <li>DRC</li>
                </ul>
              </div>
              <div className="market-region">
                <h3>Asia</h3>
                <ul>
                  <li>Sri Lanka</li>
                  <li>Malaysia</li>
                </ul>
              </div>
              <div className="market-region">
                <h3>Europe</h3>
                <ul>
                  <li>Baltic States</li>
                  <li>UK</li>
                  <li>Turkey</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Our Mission</h2>
            <p>
              Our mission is to empower producers and buyers through ethical sourcing, timely deliveries,
              and global market insight. We are committed to building sustainable trade relationships
              that benefit all stakeholders in the supply chain.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImportExport; 