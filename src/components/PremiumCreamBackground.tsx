import React, { useEffect, useRef, useState } from 'react';

export default function PremiumCreamBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track mouse coordinates with smoothing (lerp)
  const mouseRef = useRef({ x: 0.5, y: 0.5 }); // Normalized 0 to 1
  const targetMouseRef = useRef({ x: 0.5, y: 0.5 });
  const [scrollY, setScrollY] = useState(0);

  // High performance animation loop using requestAnimationFrame
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize coordinates
      targetMouseRef.current = {
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      };
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let animationFrameId: number;
    
    // Select elements to apply smooth physics updates to
    const animate = () => {
      // Lerp mouse coordinates
      const dx = targetMouseRef.current.x - mouseRef.current.x;
      const dy = targetMouseRef.current.y - mouseRef.current.y;
      
      mouseRef.current.x += dx * 0.12; // Faster lerp responsiveness
      mouseRef.current.y += dy * 0.12;

      const container = containerRef.current;
      if (container) {
        // Update CSS variables for high-performance GPU-accelerated styling
        container.style.setProperty('--mouse-x', `${mouseRef.current.x * 100}%`);
        container.style.setProperty('--mouse-y', `${mouseRef.current.y * 100}%`);
        
        // Also compute relative offsets for parallax
        const offsetX = (mouseRef.current.x - 0.5) * 80; // Increased motion offset
        const offsetY = (mouseRef.current.y - 0.5) * 80;
        container.style.setProperty('--parallax-x', `${offsetX}px`);
        container.style.setProperty('--parallax-y', `${offsetY}px`);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Generate stable particle points
  const [particles, setParticles] = useState<Array<{
    id: number;
    x: number;
    y: number;
    size: number;
    baseOpacity: number;
    speedX: number;
    speedY: number;
    phase: number;
  }>>([]);

  useEffect(() => {
    // Generate particles only once on client mount
    const pArray = Array.from({ length: 28 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 1.2, // 1.2px to 3.7px
      baseOpacity: Math.random() * 0.22 + 0.12,
      speedX: (Math.random() - 0.5) * 0.04,
      speedY: -Math.random() * 0.06 - 0.03, // Gently float upwards
      phase: Math.random() * Math.PI * 2,
    }));
    setParticles(pArray);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 w-full h-full -z-50 overflow-hidden select-none pointer-events-none bg-[#FAF2E4] transition-colors duration-500"
      style={{
        // Warm-shifted cream and amber-tinted radial gradient
        background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 30%), #FAF2E4 0%, #FAF0E0 55%, #F5E6CC 85%, #EEDBAE 100%)',
      }}
    >
      {/* 1. Luxurious Interactive Lighting Glow Following the Cursor */}
      <div 
        className="absolute inset-0 w-full h-full mix-blend-screen opacity-45 filter blur-[90px] transition-transform duration-300 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(228, 192, 115, 0.46) 0%, transparent 60%)',
          transform: 'translate3d(calc(var(--parallax-x, 0px) * 0.4), calc(var(--parallax-y, 0px) * 0.4), 0)',
        }}
      />

      {/* 2. Interactive SVG Fluid Waves (Simulating satin silk curtains that undulate) */}
      <div 
        className="absolute inset-x-0 top-0 h-full opacity-[0.28] mix-blend-multiply pointer-events-none filter blur-[4px]"
        style={{
          transform: `translate3d(0, ${scrollY * -0.12}px, 0)`,
        }}
      >
        <svg className="w-full h-full" viewBox="0 0 1440 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            fill="url(#satin-wave-grad-1)" 
            opacity="0.8"
            d="M0,160 C320,240,480,80,800,180 C1120,280,1280,160,1440,220 L1440,0 L0,0 Z"
            style={{
              animation: 'fluidWaveOne 10s infinite ease-in-out alternate',
            }}
          />
          <path 
            fill="url(#satin-wave-grad-2)" 
            opacity="0.6"
            d="M0,120 C240,60,640,200,960,140 C1280,80,1360,220,1440,180 L1440,0 L0,0 Z"
            style={{
              animation: 'fluidWaveTwo 12s infinite ease-in-out alternate',
            }}
          />
          
          <defs>
            <linearGradient id="satin-wave-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FAF2E4" />
              <stop offset="50%" stopColor="#FAF0E0" />
              <stop offset="100%" stopColor="#F5E6CC" />
            </linearGradient>
            <linearGradient id="satin-wave-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FAF0E0" />
              <stop offset="50%" stopColor="#F5E6CC" />
              <stop offset="100%" stopColor="#E6C77A" stopOpacity="0.25" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 3. Handmade Fine-grain Tactile Paper Texture (Using full resolution SVG filter) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.26] pointer-events-none mix-blend-multiply">
        <filter id="live-paper-noise">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.65" 
            numOctaves="4" 
            stitchTiles="stitch" 
            result="noise" 
          />
          <feColorMatrix 
            type="matrix" 
            values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" 
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#live-paper-noise)" />
      </svg>

      {/* 4. Elegant Liquid Satin Waves (Behind text, moving gently) */}
      <div 
        className="absolute inset-0 w-full h-full mix-blend-soft-light filter blur-[100px] opacity-[0.48] pointer-events-none"
        style={{
          transform: 'translate3d(var(--parallax-x, 0px), var(--parallax-y, 0px), 0)',
        }}
      >
        {/* Soft Gold Wave */}
        <div 
          className="absolute rounded-full bg-gradient-to-tr from-[#E0B969]/35 via-[#F1DFBA]/60 to-[#FFF7EB] pointer-events-none"
          style={{
            width: '75vw',
            height: '75vw',
            left: '-15vw',
            top: '5vh',
            animation: 'silkOrbitOne 14s infinite ease-in-out alternate',
          }}
        />

        {/* Soft Champagne Wave */}
        <div 
          className="absolute rounded-full bg-gradient-to-br from-[#F5E4C8] via-[#FAF2E4]/80 to-[#EEDBAE] pointer-events-none"
          style={{
            width: '85vw',
            height: '85vw',
            right: '-25vw',
            bottom: '-10vh',
            animation: 'silkOrbitTwo 16s infinite ease-in-out alternate',
          }}
        />
      </div>

      {/* 5. Glowing Floating Dust Swarms that sway interactively */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{
          transform: 'translate3d(calc(var(--parallax-x, 0px) * 0.75), calc(var(--parallax-y, 0px) * 0.75), 0)',
        }}
      >
        {particles.map((p) => {
          // Dynamic calculated values to combine CSS keyframes with a drift based on scroll
          const animDelay = (p.id * -0.8).toFixed(2);
          const animDuration = (7 + (p.id % 12) * 0.8).toFixed(1);
          return (
            <div
              key={p.id}
              className="absolute rounded-full bg-gradient-to-b from-[#E6C77A] to-[#FAF6EF]"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: `${p.x}%`,
                top: `${p.y}%`,
                opacity: p.baseOpacity,
                boxShadow: '0 0 6px rgba(230, 199, 122, 0.35)',
                transform: 'translate3d(0, 0, 0)',
                animation: `liveParticleFloat ${animDuration}s infinite linear`,
                animationDelay: `${animDelay}s`,
              }}
            />
          );
        })}
      </div>

      {/* 6. Dynamic Edge Shadow/Vignette for Cozy Warm Feeling */}
      <div 
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, transparent 55%, rgba(109, 76, 65, 0.04) 100%)',
        }}
      />

      {/* Embedded High-Performance GPU CSS Transitions & Keyframes */}
      <style>{`
        @keyframes fluidWaveOne {
          0% {
            d: path("M0,160 C320,240,480,80,800,180 C1120,280,1280,160,1440,220 L1440,0 L0,0 Z");
          }
          50% {
            d: path("M0,190 C280,180,520,140,840,150 C1160,160,1240,220,1440,180 L1440,0 L0,0 Z");
          }
          100% {
            d: path("M0,150 C360,200,440,120,760,200 C1080,280,1320,130,1440,210 L1440,0 L0,0 Z");
          }
        }

        @keyframes fluidWaveTwo {
          0% {
            d: path("M0,120 C240,60,640,200,960,140 C1280,80,1360,220,1440,180 L1440,0 L0,0 Z");
          }
          50% {
            d: path("M0,140 C300,120,580,150,920,180 C1260,210,1320,130,1440,150 L1440,0 L0,0 Z");
          }
          100% {
            d: path("M0,110 C200,80,700,220,1000,130 C1300,40,1380,240,1440,190 L1440,0 L0,0 Z");
          }
        }

        @keyframes silkOrbitOne {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(5%, 3%, 0) rotate(30deg) scale(1.04);
          }
          100% {
            transform: translate3d(-3%, -5%, 0) rotate(60deg) scale(0.96);
          }
        }

        @keyframes silkOrbitTwo {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          50% {
            transform: translate3d(-4%, 6%, 0) rotate(-25deg) scale(1.05);
          }
          100% {
            transform: translate3d(3%, -3%, 0) rotate(50deg) scale(0.95);
          }
        }

        @keyframes liveParticleFloat {
          0% {
            transform: translate3d(0, 105vh, 0) rotate(0deg);
            opacity: 0;
          }
          8% {
            opacity: inherit;
          }
          92% {
            opacity: inherit;
          }
          100% {
            transform: translate3d(10vw, -120px, 0) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
