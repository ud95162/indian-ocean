'use client';

import Link from 'next/link';
import './CTASection.css';
import '../common.css';

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-content">
          <h4 className="cta-subtitle">PARTNER WITH US</h4>
          <h2 className="cta-title">
            Looking for a reliable global partner<br />
            in pharmaceuticals, seafood, or commodities?
          </h2>
          <div className="explore-more">
            <Link href="/talk" className="about-explore-btn">
              Let's Talk <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection; 