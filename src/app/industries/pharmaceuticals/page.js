'use client';

import './pharmaceuticals.css';

const Pharmaceuticals = () => {
  return (
    <div className="pharmaceuticals-container">
      <div className="pharmaceuticals-hero">
        <div className="phar-hero-content">
          <h1>Pharmaceuticals</h1>
          <p>Delivering high-quality, affordable medicines to global healthcare markets.</p>
        </div>
      </div>

      <div className="pharmaceuticals-content">
        <div className="content-section">
          <div className="text-content">
            <h2>WHO-GMP Certified Products</h2>
            <p>
              At Indian Ocean Imports & Exports (Pvt)Ltd, we specialize in exporting WHO-GMP certified
              pharmaceutical products manufactured in Sri Lanka and India. Our portfolio includes generic
              and antibiotic formulations that meet international safety and regulatory standards.
            </p>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Product Range</h2>
            <ul>
              <li>Broad-spectrum and targeted antibiotics</li>
              <li>Essential generics for public health systems</li>
              <li>Formulations: tablets, capsules, injectables, oral suspensions</li>
            </ul>
          </div>
        </div>

        <div className="content-section">
          <div className="text-content">
            <h2>Global Compliance</h2>
            <p>
              We ensure traceability and regulatory compliance through partnerships with certified
              manufacturers, serving clients across the DRC and West African nations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pharmaceuticals; 