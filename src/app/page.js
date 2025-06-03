'use client';

import './page.css';
import {
  HeroSection,
  CompanyScroll,
  IntroSection,
  AboutSection,
  IndustriesSection,
  PhilosophySection,
  CTASection
} from './components/Home';

export default function Home() {
  return (
    <main className="home-page">
      <div id="home">
        <HeroSection />
      </div>
      <div id="company-scroll">
        <CompanyScroll />
      </div>
      <div id="intro">
        <IntroSection />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <div id="what-we-do">
        <IndustriesSection />
      </div>
      <div id="philosophy">
        <PhilosophySection />
      </div>
      <div id="partner">
        <CTASection />
      </div>
    </main>
  );
}
