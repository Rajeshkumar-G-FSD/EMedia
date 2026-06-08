import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onInquireClick: () => void;
}

export default function Navbar({ onInquireClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section for indicator
      const sections = ['services', 'gallery', 'booking'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // offset of glass header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { label: 'Weddings', sectionId: 'services', activeKey: 'services-weddings' },
    { label: 'Balloons', sectionId: 'services', activeKey: 'services-balloons' },
    { label: 'Corporate', sectionId: 'services', activeKey: 'services-corporate' },
    { label: 'Gallery', sectionId: 'gallery', activeKey: 'gallery' },
    { label: 'Booking', sectionId: 'booking', activeKey: 'booking' }
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-4 glass-nav shadow-md'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center text-left tracking-[0.25em] text-[#0E2F76] font-display font-bold text-xl md:text-2xl cursor-pointer hover:opacity-80 transition-opacity"
            id="nav-logo"
          >
            AURA EVENTS
          </button>

          {/* Desktop Navigation links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSection(link.sectionId)}
                className="relative text-xs font-accent font-semibold uppercase tracking-wider text-[#4A5568] hover:text-[#0E2F76] transition-colors py-2 cursor-pointer outline-none"
              >
                {link.label}
                {/* Visual active indicator dot */}
                {activeSection === link.sectionId && (
                  <motion.span
                    layoutId="activeDot"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#0E2F76]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Call To Action button (Desktop) */}
          <div className="hidden md:block">
            <button
              onClick={onInquireClick}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-[#0E2F76] text-white text-[11px] font-accent font-bold uppercase tracking-widest hover:bg-[#6FA9FF] active:scale-95 transition-all duration-300 rounded shadow-sm hover:shadow cursor-pointer"
              id="cta-nav-inquire"
            >
              Inquire Now
            </button>
          </div>

          {/* Mobile menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#0E2F76] p-2 hover:bg-[#0E2F76]/5 rounded transition-colors focus:outline-none"
            id="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[65px] z-40 bg-[#F4FEFF] border-b border-[#0E2F76]/10 px-6 py-8 flex flex-col gap-6 shadow-xl max-h-[80vh] overflow-y-auto"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSection(link.sectionId)}
                  className="text-left font-accent font-semibold text-xs uppercase tracking-widest text-[#4A5568] hover:text-[#0E2F76] py-2 border-b border-[#0E2F76]/5 active:pl-2 transition-all"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onInquireClick();
              }}
              className="w-full mt-2 py-4 bg-[#0E2F76] text-white text-xs font-accent font-bold uppercase tracking-wider rounded text-center shadow-lg hover:bg-[#6FA9FF] transition-colors"
            >
              Inquire Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
