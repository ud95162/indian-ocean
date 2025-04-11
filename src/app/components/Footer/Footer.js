'use client';

import Link from 'next/link';
import './Footer.css';
import { handleNavigation } from '../../utils/scrollUtils';

const Footer = () => {
  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle subscription logic here
    console.log('Subscription submitted');
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="top-navigation">
          <div className="nav-container">
            <a href="#home" onClick={(e) => handleNavigation(e, 'home')}>HOME</a>
            <span className="separator">|</span>
            <a href="#about" onClick={(e) => handleNavigation(e, 'about')}>ABOUT US</a>
            <span className="separator">|</span>
            <a href="#intro" onClick={(e) => handleNavigation(e, 'intro')}>WHO WE ARE</a>
            <span className="separator">|</span>
            <a href="#what-we-do" onClick={(e) => handleNavigation(e, 'what-we-do')}>WHAT WE DO</a>
            <span className="separator">|</span>
            <a href="#philosophy" onClick={(e) => handleNavigation(e, 'philosophy')}>OUR PHILOSOPHY</a>
            <span className="separator">|</span>
            <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')}>PARTNER WITH US</a>
            <span className="separator">|</span>
            <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')}>CONTACT US</a>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="contact-section">
          <div className="contact-info">
            <p>Call: +94 77 712 3456</p>
            <p>Email: info@indianocean.lk</p>
            <p>Address: No. 1234, Lorem Ipsum Dolor, Sitamete</p>
          </div>
        </div>
      </div>

      <div className="footer-bottom-container">
        <div className="newsletter-container">
            <div className="newsletter-content">
              <div className="envelope-icon">
                <img src="/icons/email.svg" alt="Newsletter" />
              </div>

              <div className="newsletter-text">
               <p> <strong>Subscribe to our Newsletter</strong> and get updates about Indian Ocean</p>
              </div>
            </div>

            <div className="subscribe-button-container">
              <button className="subscribe-btn" onClick={handleSubscribe}>
                SUBSCRIBE NEWSLETTER
              </button>
            </div>

            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-icon">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="social-icon">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-icon">
              <i className="fab fa-instagram"></i>
            </a>
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            <Link href="/faq">FAQ</Link>
            <span className="separator">|</span>
            <Link href="/privacy-policy">PRIVACY POLICY</Link>
            <span className="separator">|</span>
            <Link href="/terms-conditions">TERMS & CONDITIONS</Link>
          </div>
          <div className="footer-copyright">
            © 2025 Indian Ocean. All Rights Reserved | Design and Development by Cloud Design
          </div>
        </div>
        <div className="footer-bottom-line">
        </div>
      </div>
    </footer>
  );
};

export default Footer; 