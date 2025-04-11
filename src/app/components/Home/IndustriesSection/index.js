'use client';

import Link from 'next/link';
import { useState } from 'react';
import './IndustriesSection.css';
import '../common.css';

const IndustriesSection = () => {
  const industries = [
    {
      id: 1,
      image: "/images/01.jpg",
      alt: "Pharmaceuticals",
      subtitle: "WHAT WE DO",
      title: "PHARMACEUTICALS",
      text: "Industry-leading medications built on science and precision.",
      link: "/industries/pharmaceuticals"
    },
    {
      id: 2,
      image: "/images/02.jpg",
      alt: "Seafood Processing",
      subtitle: "WHAT WE DO",
      title: "SEAFOOD PROCESSING (LATUM)",
      text: "Delivering premium seafood from the fresh seafood to you.",
      link: "/industries/seafood"
    },
    {
      id: 3,
      image: "/images/03.jpg",
      alt: "Aquaculture",
      subtitle: "WHAT WE DO",
      title: "AQUACULTURE",
      text: "Sustainable farming using responsible farming and systems.",
      link: "/industries/aquaculture"
    },
    {
      id: 4,
      image: "/images/01.jpg",
      alt: "Trading",
      subtitle: "WHAT WE DO",
      title: "TRADING",
      text: "Global trading solutions with efficient supply chain management.",
      link: "/industries/trading"
    },
    {
      id: 5,
      image: "/images/02.jpg",
      alt: "Import & Export",
      subtitle: "WHAT WE DO",
      title: "IMPORT & EXPORT",
      text: "International trade services connecting markets worldwide.",
      link: "/industries/import-export"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeArrow, setActiveArrow] = useState('right');
  const itemsPerPage = 3;
  const totalPages = Math.ceil(industries.length / itemsPerPage);
  const currentPageIndex = Math.floor(currentIndex / itemsPerPage);

  const handlePrevClick = () => {
    setActiveArrow('left');
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex === 0 ? Math.max(0, industries.length - itemsPerPage) : prevIndex - 1;
      return newIndex;
    });
  };

  const handleNextClick = () => {
    setActiveArrow('right');
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex >= industries.length - itemsPerPage ? 0 : prevIndex + 1;
      return newIndex;
    });
  };

  // Ensure visible industries don't exceed the array bounds
  const endIndex = Math.min(currentIndex + itemsPerPage, industries.length);
  const visibleIndustries = industries.slice(currentIndex, endIndex);

  return (
    <section className="industries-section">
      <div className="industrial-container">
        <p className="section-subtitle">WHAT WE DO</p>
        <h2 className="section-title">Industries We Power</h2>
        <div className="industries-grid-container">
          <div className="industries-grid">
            {visibleIndustries.map((industry) => (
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
                      Explore More <span className="arrow">→</span>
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
              <span>→</span>
            </div>
            <div className={`arrow-container-right ${activeArrow === 'right' ? 'active' : ''}`} onClick={handleNextClick}>
              <span>→</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection; 