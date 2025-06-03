'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import './IndustriesSection.css';
import '../common.css';
import Image from "next/image";

const IndustriesSection = () => {
  const industries = [
    {
      id: 1,
      image: "/images/agriculture.jpg",
      alt: "AGRICULTURE",
      subtitle: "WHAT WE DO",
      title: "AGRICULTURE",
      text: "Driving sustainable agriculture with a focus on cocoa farming across Africa and Asia.",
      link: "/industries/agriculture"
    },
    {
      id: 1,
      image: "/images/01.jpg",
      alt: "Pharmaceuticals",
      subtitle: "WHAT WE DO",
      title: "PHARMACEUTICALS",
      text: "IDelivering trusted, high-quality medical products through advanced manufacturing and global distribution.",
      link: "/industries/pharmaceuticals"
    },

    {
      id: 2,
      image: "/images/02.jpg",
      alt: "Seafood Processing",
      subtitle: "WHAT WE DO",
      title: "SEAFOOD PROCESSING (LATVIA)",
      text: "Processing premium salmon and seafood in Latvia for global markets with a focus on quality and freshness.",
      link: "/industries/seafood"
    },
    {
      id: 3,
      image: "/images/03.jpg",
      alt: "Aquaculture",
      subtitle: "WHAT WE DO",
      title: "AQUACULTURE",
      text: "Leading sustainable seafood farming in Sri Lanka with eco-friendly practices and export-grade products.",
      link: "/industries/aquaculture"
    },
    {
      id: 4,
      image: "/images/trad.png",
      alt: "Trading",
      subtitle: "WHAT WE DO",
      title: "TRADING",
      text: "Efficient global trading solutions specializing in food products, cocoa, and seafood.",
      link: "/industries/trading"
    },
    {
      id: 5,
      image: "/images/export.png",
      alt: "Import & Export",
      subtitle: "WHAT WE DO",
      title: "IMPORT & EXPORT",
      text: "International trade services bridging markets through reliable supply chain operations.",
      link: "/industries/import-export"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeArrow, setActiveArrow] = useState('right');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [visibleCardsCount, setVisibleCardsCount] = useState(3);

  useEffect(() => {
    const updateVisibleCardsCount = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth <= 768) {
          setVisibleCardsCount(1);
        } else if (window.innerWidth <= 1024) {
          setVisibleCardsCount(2);
        } else {
          setVisibleCardsCount(3);
        }
      }
    };

    // Initial call
    updateVisibleCardsCount();

    // Add event listener for window resize
    window.addEventListener('resize', updateVisibleCardsCount);

    // Cleanup
    return () => window.removeEventListener('resize', updateVisibleCardsCount);
  }, []);

  const handlePrevClick = () => {
    if (isTransitioning) return;
    setActiveArrow('left');
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex === 0 ? Math.max(0, industries.length - visibleCardsCount) : prevIndex - visibleCardsCount;
      return newIndex;
    });
    setTimeout(() => setIsTransitioning(false), 500);
  };

  const handleNextClick = () => {
    if (isTransitioning) return;
    setActiveArrow('right');
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex >= industries.length - visibleCardsCount ? 0 : prevIndex + visibleCardsCount;
      return newIndex;
    });
    setTimeout(() => setIsTransitioning(false), 500);
  };

  // Calculate the transform style for sliding
  const transformStyle = {
    transform: `translateX(-${currentIndex * (100 / visibleCardsCount)}%)`
  };

  return (
    <section className="industries-section">
      <div className="industrial-container">
        <p className="section-subtitle">WHAT WE DO</p>
        <h2 className="section-title">Industries We Power</h2>
        <div className="industries-grid-container">
          <div className="industries-grid" style={transformStyle}>
            {industries.map((industry) => (
              <div className="industry-card" key={industry.id}>
                <div className="industry-image">
                  <img src={industry.image} alt={industry.alt} />
                </div>
                <div className="industry-content">
                  <h3 className="industry-subtitle">{industry.subtitle}</h3>
                  <h2 className="industry-title">{industry.title}</h2>
                  <p className="industry-text">{industry.text}</p>
                  <div className="explore-more">
                    <Link href={industry.link} className="explore-btn">
                      Explore More <Image width={16} height={16} className="arrow" alt="arrow" src="/icons/arrow-black.svg"/>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="careosal-container">
          <div className='carosal-content-container'>
            <div className={`arrow-container ${activeArrow === 'left' ? 'active' : ''}`} onClick={handlePrevClick}>
              <Image width={12} height={12} className="arrow" alt="arrow" src="/icons/arrow-black.svg"/>
            </div>
            <div className={`arrow-container-right ${activeArrow === 'right' ? 'active' : ''}`} onClick={handleNextClick}>
              <Image width={12} height={12} className="arrow" alt="arrow" src="/icons/arrow-black.svg"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
