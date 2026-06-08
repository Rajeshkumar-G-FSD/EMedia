import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import BookingForm from './components/BookingForm';
import InteractiveChat from './components/InteractiveChat';

export default function App() {
  // Shared state to pre-fill or pre-select choices inside BookingForm
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const handleInquireScroll = () => {
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      const offset = 90;
      const elementPosition = bookingSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleViewGalleryScroll = () => {
    const gallerySection = document.getElementById('gallery');
    if (gallerySection) {
      const offset = 90;
      const elementPosition = gallerySection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Callback when user selects category from bento list/drawer
  const handleSelectServiceType = (type: string) => {
    setSelectedCategory(type);
    // Smooth scroll down to booking section
    setTimeout(() => {
      handleInquireScroll();
    }, 100);
  };

  // Pre-fills form fields based on chatbot prompt selections
  const handlePreFillFromChat = (type: string, message: string) => {
    setSelectedCategory(type);
    
    // Also inject details values if matching the form elements
    const detailsInput = document.getElementById('details') as HTMLTextAreaElement | null;
    if (detailsInput) {
      // Trigger native state input value replacement
      detailsInput.value = message;
      // Dispatch input change event manually for standard React state trackers
      const event = new Event('input', { bubbles: true });
      detailsInput.dispatchEvent(event);
    }

    setTimeout(() => {
      handleInquireScroll();
    }, 120);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden select-none bg-[#F4FEFF]">
      
      {/* 1. Header Navigation Bar */}
      <Navbar onInquireClick={handleInquireScroll} />

      {/* 2. Main content pages */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero
          onInquireClick={handleInquireScroll}
          onViewGalleryClick={handleViewGalleryScroll}
        />

        {/* Services & Curated Experiences Section */}
        <Services onSelectServiceType={handleSelectServiceType} />

        {/* Gallery Preview & Portfolio Lightbox */}
        <Gallery />

        {/* Luxury Booking Form Section */}
        <BookingForm selectedCategory={selectedCategory} />
        
      </main>

      {/* 3. Luxury Brand Footer matching the style guide */}
      <footer className="w-full bg-[#E6F0F1] border-t border-[#0E2F76]/10 select-text">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Logo brand */}
          <div className="font-display font-black text-2xl text-[#0E2F76] tracking-[0.2em]">
            AURA EVENTS
          </div>

          {/* Links panel */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {['Privacy Policy', 'Terms of Service', 'Press Kit', 'Contact'].map((linkText) => (
              <a
                key={linkText}
                href="#"
                className="font-accent font-bold text-xs text-[#4A5568] hover:text-[#0E2F76] uppercase tracking-wider transition-colors outline-none focus:ring-1 focus:ring-[#0E2F76]/30 px-1 rounded cursor-pointer"
              >
                {linkText}
              </a>
            ))}
          </div>

          {/* Copyright signature */}
          <div className="font-sans text-[11px] text-[#4A5568] opacity-75 text-center md:text-right font-medium">
            © {new Date().getFullYear()} AURA LUXE EVENTS. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

      {/* 4. Interactive WhatsApp Chatbot Concierge button */}
      <InteractiveChat onPreFillRequest={handlePreFillFromChat} />
      
    </div>
  );
}
