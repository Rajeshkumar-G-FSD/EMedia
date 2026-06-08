import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolioData } from '../data';
import { PortfolioItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Weddings' | 'Balloons' | 'Corporate' | 'Milestone'>('All');
  const [showFullArchive, setShowFullArchive] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter items based on selected category
  const filteredItems = portfolioData.filter((item) => {
    if (activeCategory === 'All') return true;
    return item.category === activeCategory;
  });

  // Decide what layout to show:
  // If not full archive, we'll show the exact initial layout (3 items matching the mockup)
  // Else we will show all matching category items.
  const displayItems = showFullArchive || activeCategory !== 'All'
    ? filteredItems
    : filteredItems.slice(0, 3); // Royal Gala, Table Setting, Staircase Installation

  const openLightbox = (id: string) => {
    const idx = portfolioData.findIndex((item) => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : portfolioData.length - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < portfolioData.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="gallery" className="py-24 bg-white relative border-t border-[#0E2F76]/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        
        {/* Gallery Title Panel */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="font-display font-semibold text-3xl md:text-[40px] text-[#0E2F76] mb-4">
              Premium Gallery
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#4A5568] leading-relaxed">
              A glimpse into our portfolio of meticulously designed spaces. We let the atmosphere speak for itself.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Category selection */}
            <div className="flex flex-wrap gap-2">
              {(['All', 'Weddings', 'Balloons', 'Corporate', 'Milestone'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    // Reset archive toggler if switching categories to avoid layout confusion
                    if (cat !== 'All') setShowFullArchive(true);
                  }}
                  className={`px-3 py-1.5 rounded text-[10px] font-accent uppercase tracking-widest transition-all cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#0E2F76] text-white'
                      : 'bg-transparent text-[#4A5568] hover:bg-[#0E2F76]/5 border border-transparent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* View Full archive button */}
            {activeCategory === 'All' && (
              <button
                onClick={() => setShowFullArchive(!showFullArchive)}
                className="group flex items-center gap-2 text-[#0E2F76] font-accent text-xs font-bold uppercase tracking-wider hover:text-[#6FA9FF] transition-colors cursor-pointer outline-none shrink-0"
              >
                <span>{showFullArchive ? 'COLLAPSE GRID' : 'VIEW FULL ARCHIVE'}</span>
                <ArrowRight className={`w-3.5 h-3.5 transition-transform ${showFullArchive ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
              </button>
            )}
          </div>
        </div>

        {/* Masonry or Grid Display based on mockup layout values */}
        <AnimatePresence mode="popLayout">
          {(!showFullArchive && activeCategory === 'All') ? (
            /* Explicit mockup bento grid structure (3 elements exactly styled in layout) */
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[800px]"
            >
              {/* Card 1: Large feature, col-span-8, row-span-2 */}
              <div
                onClick={() => openLightbox('royal-gala')}
                className="md:col-span-8 md:row-span-2 group relative overflow-hidden rounded-lg glass-card border-none h-[400px] md:h-full cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-[#F4FEFF]/15 group-hover:bg-[#F4FEFF]/5 transition-colors duration-500 z-10" />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY0e2nrufjSpzUwtFjOIa5Sl5Wbfh9CLJj9HRxNPrbF9sVNXzpdR9rfRWCNa07eBHzLvGgv99ylXjOnscevA6ID14TiIvZyoLuSO2GgFMCDNMlP18gXCMioh7305KufAbMksaWqV_zT8I53BbMBkq_RF7sGZY8hsr7yWTPvLRy0yx8fswpWiy7K_W7F1x7vu08-2ItiR52l_eu1PT3maD6BlGpsgIdKt1Sw7TG9jj9um9WeScn28JZxq0Awikv_KYkEKmYQixWztY"
                  alt="A vast, cinematic ballroom space transformed for a luxury gala"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="text-[#0E2F76] font-accent text-[9px] font-bold tracking-widest uppercase bg-white/90 px-3 py-1.5 rounded shadow-sm">
                    THE ROYAL GALA
                  </span>
                </div>
              </div>

              {/* Card 2: Small Top, col-span-4, h-[388px] approx */}
              <div
                onClick={() => openLightbox('gold-geometric')}
                className="md:col-span-4 h-[250px] md:h-full group relative overflow-hidden rounded-lg glass-card border-none cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-[#F4FEFF]/15 group-hover:bg-[#F4FEFF]/5 transition-colors duration-500 z-10" />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuASoWNP-5Ge30uobOAo8jRING0NTWLh_C73VdYkuy1Iaj8nNrFPAgwEdIg5Ffu06T2QwmR1dd1Xr2YIB5Ve-keKPrGj3rdZE7X6-PU38NSnCmk_B2mUlSmIzHIhVsvUfk-9Xv2nGoV0U3XETBh5nbdlxffSsA04CYMd_HwFBTj72R7wRK6NRV1ffbdRGnnj5g9FMAzeVjzn2BnQ_fMd5YY3aQJ0IDhPg2r1AsoePVu3RI782yU-_a9u6jgKPzv42ru4Qi3o6_xOoKI"
                  alt="Close-up detail of a bespoke luxury table setting"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="text-[#0E2F76] font-accent text-[9px] font-bold tracking-widest uppercase bg-white/90 px-3 py-1.5 rounded shadow-sm">
                    TABLE DETAILS
                  </span>
                </div>
              </div>

              {/* Card 3: Small Bottom, col-span-4, h-[388px] approx */}
              <div
                onClick={() => openLightbox('orchid-sculpture')}
                className="md:col-span-4 h-[250px] md:h-full group relative overflow-hidden rounded-lg glass-card border-none cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-[#F4FEFF]/15 group-hover:bg-[#F4FEFF]/5 transition-colors duration-500 z-10" />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDliy9pgNYnrUjHeVMTEcTiFF0Csmr2aWd4LWdHMSA4_AGWyM_W7WVhyl0qYyQ4OWoBxktGyezm6dEnkhoEEOQ0rWnqywrM550M6AoPSEEOW07_5JBEi5Z0tA8zJ5N9VSfpSORv5v5F4qzBR6iY_xx4TIwLNXCExxXDRygzuA2TMeUjWS6yedwCaYzaIX-kkg6CGspfh70pa5_46ZQqyWZPudx2GuAzrwR99iEw0lYFlNqWc9ys4cDFne-AbKuWAsFjbJvKjZVdV6M"
                  alt="Striking organic balloon and floral installation on grand staircase"
                  className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-6 left-6 z-20">
                  <span className="text-[#0E2F76] font-accent text-[9px] font-bold tracking-widest uppercase bg-white/90 px-3 py-1.5 rounded shadow-sm">
                    GRAND SCULPTURE
                  </span>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Flexible grid layout for Category Filtration / Full Archive */
            <motion.div
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {displayItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  onClick={() => openLightbox(item.id)}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-lg glass-card border-none aspect-[4/3] sm:aspect-[3/4] lg:aspect-square cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-[#F4FEFF]/15 group-hover:bg-[#F4FEFF]/5 transition-colors duration-500 z-10" />
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-white/60 font-accent text-[8px] font-bold tracking-wider uppercase block mb-1">
                      {item.category}
                    </span>
                    <h4 className="text-white font-display font-medium text-base sm:text-lg mb-1 leading-tight group-hover:text-sky-200 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-white/70 font-sans text-xs line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Exquisite Lightbox overlay with Swiper Controls */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark blur block backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 text-white/75 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer z-10"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Swiper Layout Controls */}
            <button
              onClick={handlePrevImage}
              className="absolute left-4 md:left-8 p-3 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-colors cursor-pointer z-10 select-none"
              aria-label="Previous Project"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-4 md:right-8 p-3 text-white/50 hover:text-white hover:bg-white/5 rounded-full transition-colors cursor-pointer z-10 select-none"
              aria-label="Next Project"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Main Lightbox body */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative max-w-5xl w-full flex flex-col md:flex-row gap-6 bg-[#00174a]/30 border border-white/10 rounded-xl overflow-hidden z-10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Column: Huge responsive image */}
              <div className="md:w-3/5 aspect-[4/3] md:aspect-auto md:max-h-[70vh] bg-neutral-900 overflow-hidden">
                <img
                  src={portfolioData[lightboxIndex].imageUrl}
                  alt={portfolioData[lightboxIndex].title}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Right Column: Information Panel */}
              <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between text-neutral-200">
                <div>
                  <span className="text-[10px] font-accent font-bold tracking-widest text-[#6FA9FF] uppercase">
                    {portfolioData[lightboxIndex].category} ARCHIVE
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white mt-1 mb-4">
                    {portfolioData[lightboxIndex].title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed opacity-95 mb-6">
                    {portfolioData[lightboxIndex].description}
                  </p>

                  <div className="border-t border-white/10 pt-4 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-accent font-bold text-[9px] tracking-wider uppercase text-neutral-400">Scale Capacity:</span>
                      <span className="font-display text-neutral-100">{portfolioData[lightboxIndex].capacity || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-accent font-bold text-[9px] tracking-wider uppercase text-neutral-400">Theme Palette:</span>
                      <span className="font-display text-neutral-100">{portfolioData[lightboxIndex].themeColor || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-accent font-bold text-[9px] tracking-wider uppercase text-neutral-400">Curation Date:</span>
                      <span className="font-display text-neutral-100">{portfolioData[lightboxIndex].date || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex justify-between items-center text-[10px] font-semibold text-neutral-400">
                  <span>AURA LUXE PORTFOLIO</span>
                  <span>{lightboxIndex + 1} / {portfolioData.length}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
