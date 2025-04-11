'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import './Header.css';
import { handleNavigation } from '../../utils/scrollUtils';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  // Check for hash in URL on component mount and scroll to that section
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Remove the # character
      const id = hash.substring(1);
      // Small delay to ensure DOM is fully loaded
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">

        <nav className="main-nav">
          <ul>
            <li>
              <div className="hamberger">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </li>
            <li><a href="#home" onClick={(e) => handleNavigation(e, 'home')}>HOME</a></li>
            <li><a href="#about" onClick={(e) => handleNavigation(e, 'about')}>ABOUT US</a></li>
            <li><a href="#what-we-do" onClick={(e) => handleNavigation(e, 'what-we-do')}>WHAT WE DO</a></li>
            <li><a href="#intro" onClick={(e) => handleNavigation(e, 'intro')}>WHO WE ARE</a></li>
            <li><a href="#philosophy" onClick={(e) => handleNavigation(e, 'philosophy')}>OUR PHILOSOPHY</a></li>
          </ul>
        </nav>
        <div className="logo">
          <a href="#home" onClick={(e) => handleNavigation(e, 'home')}>
            <img src="/images/logo.png" alt="Indian Ocean" />
          </a>
        </div>
        <div className="header-right">
          <div className="explore-info">
            <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')}>PARTNER WITH US</a>
          </div>
          <div className="contact">
            <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')}>CONTACT US</a>
          </div>
          <div className="cta-button">
            <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')} className="btn-talk">Let's Talk</a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header; 