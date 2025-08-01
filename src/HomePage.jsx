
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import HeroSection from './components/HeroSection';
import Trust from './components/Trust';
const HomePage = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Categories Sidebar - Now in MobileMenu component */}
        </div>

     
        <HeroSection/>
        {/* Promo Banner */}
        <div className="mb-8" data-aos="fade-up">
          <img src="/promo-banner.webp" alt="Promo Banner" className="w-full rounded" />
        </div>
        <Trust/>
      </main>
    </div>
  );
};

export default HomePage;