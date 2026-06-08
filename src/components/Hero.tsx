import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, HelpCircle, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onInquireClick: () => void;
  onViewGalleryClick: () => void;
}

export default function Hero({ onInquireClick, onViewGalleryClick }: HeroProps) {
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const sequenceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState<number>(1);
  const [isUsingSequence, setIsUsingSequence] = useState<boolean>(false);
  const [isPreloading, setIsPreloading] = useState<boolean>(true);
  const [showInteractionTip, setShowInteractionTip] = useState<boolean>(true);

  // Initialize and preload 240 image frames in the background
  useEffect(() => {
    let loadedCount = 0;
    const totalFrames = 240;

    // Fast resolution check for first frame to set mode
    const checkImg = new Image();
    checkImg.onload = () => {
      // If first placeholder is 1x1, stay on base luxury fallback background
      if (checkImg.naturalWidth > 1) {
        setIsUsingSequence(true);
      }
    };
    checkImg.src = '/images/ezgif-frame-001.jpg';

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/images/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      
      const handleLoad = () => {
        loadedCount++;
        if (loadedCount >= 30) { // Enough frames to begin showing UI cleanly
          setIsPreloading(false);
        }
      };

      img.onload = handleLoad;
      img.onerror = handleLoad;
      imagesRef.current.push(img);
    }

    // Dismiss tip after 6 seconds
    const timer = setTimeout(() => {
      setShowInteractionTip(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  // Frame Sequence Canvas Drawing Loop
  useEffect(() => {
    const canvas = sequenceCanvasRef.current;
    if (!canvas || !isUsingSequence) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };

    const drawFrame = (frameIndex: number) => {
      const img = imagesRef.current[frameIndex - 1];
      if (!img || !img.complete || img.naturalWidth <= 1) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Handle custom standard Cover scaling behavior in 2D Canvas context
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      drawFrame(currentFrame);
    });

    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    resizeCanvas();
    drawFrame(currentFrame);

    return () => {
      observer.disconnect();
    };
  }, [currentFrame, isUsingSequence]);

  // Sparkles Floating Particles Canvas Logic
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;
      color: string;
    }> = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      if (!canvas) return;
      canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
      initParticles();
    });

    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const initParticles = () => {
      if (!canvas) return;
      particles = [];
      const count = window.innerWidth < 768 ? 35 : 70;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: Math.random() * 0.4 - 0.2,
          speedY: Math.random() * -0.4 - 0.1, // slowly drift upwards
          opacity: Math.random() * 0.4 + 0.2,
          color: Math.random() > 0.5 ? '111, 169, 255' : '255, 255, 255', // Sky Blue or Pure White
        });
      }
    };

    const animate = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }

        if (p.x < 0 || p.x > canvas.width) {
          p.speedX = -p.speedX;
        }

        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    resizeCanvas();
    initParticles();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  // Multi-Modal Scroll and Scrubbing handlers
  useEffect(() => {
    // 1. Scroll-driven mapping
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScrollHeight = window.innerHeight; // Map across the first viewport
      const fraction = Math.max(0, Math.min(1, scrollY / maxScrollHeight));
      const targetFrame = Math.floor(fraction * 239) + 1;
      setCurrentFrame(targetFrame);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Mouse Move scrubbing overlay mapping (horizontal axis)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isUsingSequence) return;
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    const targetFrame = Math.floor(ratio * 239) + 1;
    setCurrentFrame(targetFrame);
  };

  // 3. Touch Drag scrubbing overlay mapping for mobile devices
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isUsingSequence) return;
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, x / rect.width));
    const targetFrame = Math.floor(ratio * 239) + 1;
    setCurrentFrame(targetFrame);
  };

  const handleScrollDown = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      const offset = 90;
      const elementPosition = servicesSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24"
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* Background Graphic & Light Layers */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {/* Soft elegant linear background overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4FEFF]/95 via-[#F4FEFF]/75 to-[#F4FEFF] z-10" />

        {isUsingSequence ? (
          /* Active Image Sequence Player Background */
          <canvas
            ref={sequenceCanvasRef}
            className="w-full h-full object-cover select-none pointer-events-none transition-all duration-300"
            style={{ opacity: isPreloading ? 0.1 : 0.45 }}
          />
        ) : (
          /* High-resolution fallback backdrop */
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBc_GHCcx_nLDF4TcRDo3-qM9cp5M7darmFcawJoC5aau5lpHTOnBCb1b_BIsFzdiX5WyOunmAx1tCahR-nuGnQNdEJNWbLwcWxjvhiCR-GvSMCN8mHbM9fMyxMvKDHvIvTi8hqgNvKO70BC3U0q9clhKls6VNwtavEuqyXLRD55-jCL63aUuldZbYIkZHsAHo7TcCcuklQ_sARzsOWlIx1aMTewVq6MRbnrNllHKBORuPslzO8v0tSKJG0zdfUL0AMtbBQkgLegTQ"
            alt="Luxury balloon decorations and event setup backdrop"
            aria-hidden="true"
            className="w-full h-full object-cover object-center opacity-40 select-none"
          />
        )}
      </div>

      {/* Floating Sparkles Particles Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 z-10 pointer-events-none w-full h-full"
        id="particle-canvas"
      />

      {/* Hero Central Pitch */}
      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center select-text">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6"
        >
          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-[64px] leading-[1.1] text-[#001a52] tracking-tight">
            <span className="royal-glow-text font-black block mb-2">Transforming Moments</span>
            Into Masterpieces
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-sans text-[#4A5568] text-base sm:text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
        >
          Bespoke Balloon Decor &amp; Luxury Event Management for Weddings, Corporate, and Premium Celebrations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onInquireClick}
            className="inline-flex items-center justify-center px-8 py-4 bg-[#0E2F76] hover:bg-[#6FA9FF] text-white text-xs font-accent font-bold uppercase tracking-widest rounded transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
            id="hero-inquire-btn"
          >
            Inquire Now
          </button>
          <button
            onClick={onViewGalleryClick}
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent hover:bg-[#0E2F76]/10 text-[#0E2F76] border border-[#0E2F76]/40 text-xs font-accent font-bold uppercase tracking-widest rounded transition-all duration-300 active:scale-95 cursor-pointer"
            id="hero-gallery-btn"
          >
            View Gallery
          </button>
        </motion.div>
      </div>

      {/* Immersive Controls Indicator */}
      {isUsingSequence && (
        <div className="absolute bottom-28 left-6 md:left-12 z-20 flex items-center gap-3 bg-white/70 backdrop-blur-sm border border-[#0E2F76]/10 rounded-lg p-3 max-w-[280px] pointer-events-none select-none">
          {isPreloading ? (
            <Loader2 className="w-4 h-4 text-[#0E2F76] animate-spin shrink-0" />
          ) : (
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
          )}
          <div className="text-left text-[10px] font-sans text-neutral-700 leading-normal">
            <span className="font-bold text-[#0E2F76] block mb-0.5">3D Interactive Backdrop Active</span>
            {isPreloading ? (
              <span>Caging premium sequence frames...</span>
            ) : (
              <span>Move mouse horizontally or swipe to scrub frame <span className="font-mono font-bold bg-[#0E2F76]/5 text-[#0E2F76] px-1.5 py-0.2 rounded">{currentFrame} / 240</span></span>
            )}
          </div>
        </div>
      )}

      {/* Bounce-Indicator Downscroll */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity animate-bounce cursor-pointer group"
        id="hero-scroll-indicator"
        aria-label="Scroll down to Curated Experiences"
      >
        <span className="font-accent font-bold text-[9px] text-[#0E2F76] tracking-[0.25em]">SCROLL</span>
        <ArrowDown className="w-4 h-4 text-[#0E2F76] group-hover:translate-y-0.5 transition-transform" />
      </button>
    </section>
  );
}
