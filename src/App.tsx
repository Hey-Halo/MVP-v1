import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceCategories from './components/ServiceCategories';
import PopularServices from './components/PopularServices';
import PromoSection from './components/PromoSection';
import PhotographerPro from './components/PhotographerPro';
import TrustedServices from './components/TrustedServices';
import PortfolioShowcase from './components/PortfolioShowcase';
import TestimonialSection from './components/TestimonialSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ServiceCategories />
      <PopularServices />
      <PromoSection />
      <PhotographerPro />
      <TrustedServices />
      <PortfolioShowcase />
      <TestimonialSection />
      <Footer />
    </div>
  );
}

export default App;