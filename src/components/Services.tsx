import React, { useState } from 'react';
import { Sparkles, Heart, Briefcase, Star, X, Check, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { servicesData } from '../data';
import { ServiceCard } from '../types';

interface ServicesProps {
  onSelectServiceType: (type: string) => void;
}

const iconComponentMap = {
  Sparkles: Sparkles,
  Heart: Heart,
  Briefcase: Briefcase,
  Star: Star,
};

// Packages and inclusions to display in interactive service detail modals
const servicePackages: Record<string, {
  tagline: string;
  features: string[];
  pricing: string;
  inclusions: string[];
}> = {
  balloons: {
    tagline: 'Monumental installations that redefine space and sculpture.',
    pricing: 'From $1,800',
    features: [
      'Organic cascading balloon arches & entryways',
      'Double-walled custom color hues tailored to your branding',
      'Integration of fresh seasonal florals and metallic elements',
      'On-site luxury engineering and professional strike services',
    ],
    inclusions: ['3D installation mockups', 'Sustainably sourced, 100% biodegradable latex', 'Metallic frame rigging', 'Pre-event color consultation'],
  },
  weddings: {
    tagline: 'Flawless execution of dream romantic celebrations.',
    pricing: 'Full Service Planning',
    features: [
      'Complete luxury venue styling and tablescape layout design',
      'Vendor vetting, contract coordination and timing logistics',
      'Day-of-event bridal concierge & choreography supervision',
      'Custom luxury illumination blueprints & atmospheric setup',
    ],
    inclusions: ['Custom storyboard rendering', 'Unlimited consultation requests', 'Rehearsal dinner planning assistance', 'Budget allocation mapping'],
  },
  corporate: {
    tagline: 'Sophisticated settings reflecting prestigious corporate values.',
    pricing: 'Tailored Corporate Packages',
    features: [
      'Bespoke product launch backdrops & media photo walls',
      'Immersive brand lounges with custom branding accents',
      'Vast gala seating arrangements with premium linear setups',
      'High-impact stage backdrops & custom entrance garlands',
    ],
    inclusions: ['Full scale CAD layout renderings', 'Fast-turn strike coordination', 'Flame-retardant safety certifies', 'Premium material sourcing'],
  },
  milestones: {
    tagline: 'Bespoke dinners, VIP milestones, and elegant anniversary setups.',
    pricing: 'From $3,500',
    features: [
      'Intimate candlelight setups with hundreds of glowing pillars',
      'Personalized luxury stationery, menus, and calligraphed items',
      'Fine linen rentals, royal blue styling & designer crystalware',
      'Vocal or instrumental background music planning',
    ],
    inclusions: ['Private sommelier guidance integration', 'Custom floral centerpieces', 'Handcrafted physical invitations', 'Photographer checklist review'],
  },
};

export default function Services({ onSelectServiceType }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null);

  const getIcon = (name: 'Sparkles' | 'Heart' | 'Briefcase' | 'Star') => {
    const IconComponent = iconComponentMap[name];
    return <IconComponent className="w-8 h-8 text-[#0E2F76] mb-6 opacity-90 transition-transform group-hover:scale-110" />;
  };

  const handleSelectPackage = (serviceKey: string) => {
    // Map the service key to options in the form
    let categoryValue = '';
    if (serviceKey === 'weddings') categoryValue = 'wedding';
    else if (serviceKey === 'corporate') categoryValue = 'corporate';
    else if (serviceKey === 'balloons') categoryValue = 'balloon';
    else if (serviceKey === 'milestones') categoryValue = 'milestone';

    if (categoryValue) {
      onSelectServiceType(categoryValue);
    }
    setSelectedService(null);
  };

  return (
    <section id="services" className="relative py-24 bg-[#F4FEFF] z-10">
      <div className="ambient-light" />
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Expertise Header */}
        <div className="text-center mb-16 select-none">
          <span className="inline-block px-4 py-1 mb-4 rounded-full bg-[#EBF5F6] text-[#0E2F76] font-accent text-[9px] font-bold tracking-widest border border-[#0E2F76]/20">
            OUR EXPERTISE
          </span>
          <h2 className="font-display font-semibold text-3xl md:text-[40px] text-[#0E2F76] mb-4">
            Curated Experiences
          </h2>
          <div className="w-16 h-px bg-[#0E2F76]/30 mx-auto" />
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => setSelectedService(service)}
              className="glass-card rounded-xl p-8 md:p-10 group relative overflow-hidden flex flex-col justify-end min-h-[340px] cursor-pointer hover:shadow-xl hover:shadow-[#0E2F76]/5 transition-all duration-300"
              id={`service-card-${service.id}`}
            >
              {/* Image background with modern blue blur overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-[0.06] group-hover:opacity-[0.14] transition-opacity duration-700 mix-blend-luminosity grayscale group-hover:grayscale-0"
                style={{ backgroundImage: `url(${service.bgUrl})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/95 to-white/60 z-10 pointer-events-none" />

              {/* Card content */}
              <div className="relative z-20">
                {getIcon(service.iconName)}
                <h3 className="font-display font-semibold text-xl md:text-2xl text-[#0E2F76] mb-3 group-hover:text-[#6FA9FF] transition-colors">
                  {service.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#4A5568] max-w-sm mb-4 leading-relaxed opacity-95">
                  {service.description}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-accent font-bold text-[#0E2F76] group-hover:text-[#6FA9FF] transition-colors">
                  <span>Explore Pack Inclusions</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Package Detail Modal Overlay */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative w-full max-w-2xl bg-[#F4FEFF] border border-[#0E2F76]/10 rounded-xl p-6 md:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 text-[#4A5568] hover:text-[#0E2F76] hover:bg-black/5 rounded-full transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & Tagline */}
              <div className="mb-6 pr-8">
                <span className="text-[10px] font-accent font-black tracking-widest text-[#6FA9FF]">OUR SERVICES</span>
                <h4 className="font-display font-bold text-2xl text-[#0E2F76] mt-1">{selectedService.title}</h4>
                <p className="font-sans text-xs sm:text-sm text-[#4A5568] italic mt-1.5 leading-relaxed opacity-90">
                  {servicePackages[selectedService.id]?.tagline}
                </p>
              </div>

              {/* Row Grid: Pricing & Inclusions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 border-t border-[#0E2F76]/10 pt-6">
                <div>
                  <h5 className="font-accent font-bold text-[10px] tracking-widest text-[#0E2F76] uppercase mb-4">Core Packages</h5>
                  <ul className="space-y-3.5">
                    {servicePackages[selectedService.id]?.features.map((feature, i) => (
                      <li key={i} className="flex gap-2.5 items-start">
                        <Check className="w-4 h-4 text-[#6FA9FF] shrink-0 mt-0.5" />
                        <span className="font-sans text-[12.5px] leading-relaxed text-[#4A5568]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="font-accent font-bold text-[10px] tracking-widest text-[#0E2F76] uppercase mb-4">Included Credentials</h5>
                  <div className="glass-card bg-[#EBF5F6]/30 p-4 rounded-lg space-y-3">
                    {servicePackages[selectedService.id]?.inclusions.map((inclusion, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0E2F76]" />
                        <span className="font-sans text-xs text-[#0a162f]">{inclusion}</span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-[#0E2F76]/10 mt-2">
                      <span className="text-[11px] text-[#4A5568] block">Approximate Pricing</span>
                      <span className="font-display font-extrabold text-base text-[#0E2F76]">
                        {servicePackages[selectedService.id]?.pricing}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-end border-t border-[#0E2F76]/10 pt-6">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-3 border border-[#0E2F76]/20 text-[#0E2F76] text-xs font-accent font-bold uppercase tracking-wider rounded bg-transparent hover:bg-black/5 active:scale-95 transition-all"
                >
                  Return to List
                </button>
                <button
                  onClick={() => handleSelectPackage(selectedService.id)}
                  className="px-6 py-3 bg-[#0E2F76] hover:bg-[#6FA9FF] text-white text-xs font-accent font-bold uppercase tracking-wider rounded shadow-md hover:shadow active:scale-95 transition-all"
                  id="modal-select-package-btn"
                >
                  Select Event Theme
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
