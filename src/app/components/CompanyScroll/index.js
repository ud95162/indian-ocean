'use client';

import './company-scroll.css';

const CompanyScroll = () => {
  const companies = [
    'Sennya FZCO Dubai',
    'Indian Ocean Imports and Exports (Pvt) Ltd – Sierra Leone',
    'Indian Ocean Imports and Exports (Pvt) Ltd – Sri Lanka',
    'Sennya Resorts (Pvt)Ltd',
    'Colombo Coins club Ltd',
    'Colombo Culinary Collection Ltd'
  ];

  // Create multiple sets of companies for seamless looping
  const repeatedCompanies = [...companies, ...companies, ...companies];

  return (
    <div className="company-scroll-container">
      <div className="company-scroll-wrapper">
        <div className="company-scroll-content">
          {repeatedCompanies.map((company, index) => (
            <div key={index} className="company-name">
              {company}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyScroll; 