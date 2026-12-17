import React from 'react';
import { Sparkles } from 'lucide-react';

interface PromoVideoBannerProps {
  onBannerClick: () => void;
}

export default function PromoVideoBanner({ onBannerClick }: PromoVideoBannerProps) {
  // NOTE FOR THE USER:
  // You can replace the placeholder 'videoUrl' below with your own video file path,
  // e.g. "/videos/sweets-promo.mp4" or any online hosted video URL.
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-slow-motion-of-honey-dripping-from-a-wooden-dipper-42934-large.mp4";
  
  // NOTE FOR THE USER:
  // You can replace the 'posterUrl' below with your own static cover image path,
  // which will display while the video loads or if the browser blocks autoplay.
  const posterUrl = "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=1200&auto=format&fit=crop&q=80";

  return (
    <div
      onClick={onBannerClick}
      className="relative w-full h-[180px] sm:h-[220px] md:h-[260px] rounded-3xl overflow-hidden cursor-pointer group shadow-lg border border-[#C9971C]/25 transition-all duration-300 hover:shadow-xl hover:scale-[1.01] my-4 select-none"
    >
      {/* 1. Background HTML5 Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster={posterUrl}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 2. Premium Semi-Transparent Gold-to-Maroon Overlay */}
      <div 
        className="absolute inset-0 bg-gradient-to-tr from-[#5C2E0C]/85 via-[#5C2E0C]/45 to-[#C9971C]/40 mix-blend-multiply" 
      />
      <div 
        className="absolute inset-0 bg-gradient-to-r from-[#5C2E0C]/90 via-[#5C2E0C]/50 to-transparent" 
      />

      {/* 3. Decorative Blurred Glowing Bubble Orbs */}
      <div className="absolute top-4 right-12 w-16 h-16 rounded-full bg-[#C9971C]/25 blur-xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-6 left-1/3 w-24 h-24 rounded-full bg-[#C9971C]/15 blur-2xl pointer-events-none" />

      {/* 4. Overlay Content Layer */}
      <div className="absolute inset-0 p-5 sm:p-6 md:p-8 flex flex-col justify-between z-10">
        
        {/* Top bar with pill badge */}
        <div className="flex justify-between items-start">
          <span className="inline-flex items-center gap-1 bg-[#C9971C] text-[#FDF6E9] text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full shadow-sm uppercase tracking-wider font-serif">
            <Sparkles className="w-3 h-3 text-[#FDF6E9] animate-spin-slow" />
            Festive Special
          </span>
          <span className="bg-[#FDF6E9] text-[#5C2E0C] text-[10px] sm:text-xs font-black px-2.5 py-1 rounded-lg shadow-sm border border-[#C9971C]/35">
            5% OFF AT CHECKOUT
          </span>
        </div>

        {/* Bottom Heading & Subtext */}
        <div className="space-y-1 sm:space-y-1.5 max-w-md sm:max-w-lg">
          <p className="text-[11px] sm:text-sm font-sans font-bold tracking-widest text-[#FDF6E9]/90 uppercase">
            Fresh & Traditional
          </p>
          <h2 
            className="font-serif text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight drop-shadow-md"
            style={{ textShadow: '1px 1px 4px rgba(92,46,12,0.8)' }}
          >
            Signature <span className="text-[#C9971C] font-black">Apoorva Sweets</span>
          </h2>
          <p className="text-xs sm:text-sm font-medium text-[#FDF6E9]/80 leading-relaxed font-sans line-clamp-1">
            Handcrafted in pure desi ghee, delivered directly to your doorstep.
          </p>
        </div>
      </div>
    </div>
  );
}
