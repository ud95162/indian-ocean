'use client';

import Link from 'next/link';
import './CTASection.css';
import '../common.css';
import Image from "next/image";
import {handleNavigation} from "@/app/utils/scrollUtils";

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
            <Link href="#contact" className="about-explore-btn" onClick={(e) => handleNavigation(e, 'contact')}>
              Let&#39;s Talk <Image width={16} height={16} alt="arrow" className="arrow" src="/icons/arrow.svg"/>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection; 