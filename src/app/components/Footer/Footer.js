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
            <a href="#" onClick={(e) => handleNavigation(e, 'home')}>HOME</a>
            <span className="separator">|</span>
            <a href="#about" onClick={(e) => handleNavigation(e, 'about')}>ABOUT US</a>
            <span className="separator">|</span>
            <a href="#intro" onClick={(e) => handleNavigation(e, 'intro')}>WHO WE ARE</a>
            <span className="separator">|</span>
            <a href="#what-we-do" onClick={(e) => handleNavigation(e, 'what-we-do')}>WHAT WE DO</a>
            <span className="separator">|</span>
            <a href="#philosophy" onClick={(e) => handleNavigation(e, 'philosophy')}>OUR PHILOSOPHY</a>
            <span className="separator">|</span>
            <a href="#partner" onClick={(e) => handleNavigation(e, 'partner')}>PARTNER WITH US</a>
            <span className="separator">|</span>
            <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')}>CONTACT US</a>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="contact-section">
          <div className="contact-info">
              <p className="tel">Call:</p>
              <a href={"tel:+94763699999"}>+94 76 369 9999 &nbsp; Sri Lanka</a>
              <a href={"tel:+94971505314379"}>+94 97 150 5314379 &nbsp; UAE</a>
              <a href={"tel:+2332990199"}>+23 32 990 199 &nbsp; Sierra Leone</a>
              {/*<a href="tel:+94777123456"> +94 77 712 3456</a>*/}
              {/*    <a href="tel:+94763699999">+94 76 369 9999</a>*/}
              {/*    <a href="tel:+94777965894">+94 77 796 5894</a>*/}
              {/*    <a href="tel:+94761572382">+94 76 157 2382</a>*/}
              <p className="tel"><strong>Email:</strong></p>
                  <a href="mailto:sayuru@indianocean.lk">
                      sayuru@indianocean.lk</a><a href="mailto:dv@hoyf.ee">
              dv@hoyf.ee</a>
              <a href="mailto:fnance@indianocean.lk">fnance@indianocean.lk</a>
              <a href="mailto:gm@indianocean.lk">gm@indianocean.lk</a>
              <a href="mailto:sales@indianocean.lk">sales@indianocean.lk</a>

            <p className="tel"><strong>Address:</strong></p>
              <p>1136/B/1, Pannipitiya Road, Thalawathugoda, Colombo, Sri Lanka.</p>
                <p>Sennya FZCO, A1,Dubai Digital Park, DSO, P.O Box 342001, Dubai, United Arab Emirates.</p>
              <p>No 16, Adelaide Street,Free Town, Sierra Leone</p>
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
               <p> <strong className="strong">Subscribe to our Newsletter</strong> and get updates about Indian Ocean</p>
              </div>
            </div>
            <div className="subscribe-button-container">
              <button className="subscribe-btn" onClick={handleSubscribe}>
                SUBSCRIBE NEWSLETTER
              </button>
            </div>
            <div className="social-icon-container">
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
        </div>
          <div className="social-icon-container-mobile">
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
                  <Link href="/legal/faq">FAQ</Link>
                  <span className="separator">|</span>
                  <Link href="/legal/privacy-policy"  >PRIVACY POLICY</Link>
                  <span className="separator">|</span>
                  <Link href="/legal/terms-conditions" >TERMS & CONDITIONS</Link>
              </div>
              <div className="footer-copyright">
                  © {new Date().getFullYear()} Ocean Imports & exports (Pvt) Ltd. All Rights Reserved | Design and Development by <a href="https://cloudedesign.com" target="_blank" rel="noopener noreferrer">CloudeDesign</a>
              </div>
          </div>

        <div className="footer-bottom-line"></div>
      </div>
    </footer>
  );
};

export default Footer; 