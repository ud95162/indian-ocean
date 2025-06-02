'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import './Header.css';
import { handleNavigation } from '../../utils/scrollUtils';
import Image from "next/image";
import {usePathname, useRouter} from "next/navigation";
import PartnerModal from '../PartnerModal/PartnerModal';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();

  const router = useRouter();

  // Scroll to top when navigating to legal page
  useEffect(() => {
    if (pathname === '/legal') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname]);

  useEffect(() => {
    // Always set scrolled to true to maintain consistent header appearance
    // setScrolled(true);

    const handleScroll = () => {
      // Keep the scroll handler for other potential scroll-based behaviors
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled, pathname]);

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
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const navigateTo = (path) => {
    router.push(path);
  }
  const isActive = (path) => {
    if (path === '/') {
      return pathname === path;
    }
    // Split the pathname into segments
    const pathSegments = pathname.split('/').filter(Boolean);
    // Get the first segment (base route)
    const baseRoute = pathSegments[0];
    // Check if the base route matches the path
    return baseRoute === path.replace('/', '');
  };

  const handlePartnerClick = (e) => {
    e.preventDefault();
    setIsPartnerModalOpen(true);
    setIsMenuOpen(false);
  };

  return (
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <nav className="main-nav">
            <ul>
              <li><a href="#" onClick={(e) => handleNavigation(e, 'home')}>HOME</a></li>
              <li><a href="#about" onClick={(e) => handleNavigation(e, 'about')}>ABOUT US</a></li>
              <li><a href="#what-we-do" onClick={(e) => handleNavigation(e, 'what-we-do')}>WHAT WE DO</a></li>
              <li><a href="#intro" onClick={(e) => handleNavigation(e, 'intro')}>WHO WE ARE</a></li>
              {/*<li><a href="#philosophy" onClick={(e) => handleNavigation(e, 'philosophy')}>OUR PHILOSOPHY</a></li>*/}
            </ul>
          </nav>
          <div className="logo">
            <a href="#home" onClick={(e) => handleNavigation(e, 'home')}>
              <Image
                  src="/images/logoocean.png"
                  alt="Indian Ocean"
                  className="desktop-logo"
                  width={220}
                  height={80}
                  priority
              />
              <Image
                  src="/images/logoocean.png"
                  alt="Indian Ocean"
                  className="mobile-logo"
                  width={120}
                  height={48}
                  priority
              />
            </a>
          </div>
          <div className="menu-container">
            <Image src='/icons/menu.svg' alt="menu" width={50} height={50} className="menu-icon" onClick={toggleMenu} ref={dropdownRef} />
          </div>
          {isMenuOpen && (
              <div className={"dropdown-menu"}>
                <ul>
                  <li><Link
                      href="#home"
                      // className={`nav-link ${isActive('/') ? 'active' : ''}`}
                      onClick={(e) =>{
                        handleNavigation(e, 'home');
                        setIsMenuOpen(false)
                      }
                      }
                      // onClick={() => setIsMenuOpen(false)}
                  >
                    HOME
                  </Link></li>
                  <li  ><Link
                      href="#about"
                      // className={`nav-link ${isActive('/about-us') ? 'active' : ''}`}
                      onClick={(e) =>{
                        handleNavigation(e, 'about');
                        setIsMenuOpen(false)
                      }
                      }
                  >
                    ABOUT US
                  </Link></li>
                  <li  ><Link
                      href="#what-we-do"
                      // className={`nav-link ${isActive('/what-we-do') ? 'active' : ''}`}
                      onClick={(e) =>{
                        handleNavigation(e, 'what-we-do');
                        setIsMenuOpen(false)
                      }
                      }
                  >
                    WHAT WE DO
                  </Link></li>
                  <li ><Link
                      href="#philosophy"
                      // className={`nav-link ${isActive('/philosophy') ? 'active' : ''}`}
                      onClick={(e) =>{
                        handleNavigation(e, 'philosophy');
                        setIsMenuOpen(false)
                      }
                      }
                  >
                    OUR PHILOSOPHY
                  </Link>
                  </li><li><Link
                    href="#partner"
                    // className={`nav-link ${isActive('/partner-with-us') ? 'active' : ''}`}
                    onClick={handlePartnerClick}
                  >
                    PARTNER WITH US
                  </Link></li>
                  <li  ><Link
                      href="/contact"
                      // className={`nav-link ${isActive('/partner-with-us') ? 'active' : ''}`}
                      onClick={(e) =>{
                        navigateTo( 'contact');
                        setIsMenuOpen(false)
                      }
                      }
                  >
                    CONTACT US
                  </Link></li>
                </ul>
              </div>
          )}
          <div className="header-right">
            <div className="explore-info">
              <a href="#partner" onClick={handlePartnerClick}>PARTNER WITH US</a>
            </div>
            <div className="contact">
              <a href="#contact" onClick={(e) => handleNavigation(e, 'contact')}>CONTACT US</a>
            </div>
            <div className="cta-button">
              <a 
                href="https://wa.me/94763699999" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-talk"
              >
                Let&#39;s Talk
              </a>
            </div>
          </div>
        </div>
        <PartnerModal 
          isOpen={isPartnerModalOpen} 
          onClose={() => setIsPartnerModalOpen(false)} 
        />
      </header>
  );
};

export default Header;
