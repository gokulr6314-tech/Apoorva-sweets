import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cake, Flame, Cookie } from 'lucide-react';

interface CategoryNavProps {
  activeCategory: string | null;
  onCategorySelect: (id: string) => void;
  isScrolled?: boolean;
  showHeader?: boolean;
}

export default function CategoryNav({ 
  activeCategory, 
  onCategorySelect,
  isScrolled = false,
  showHeader = true,
}: CategoryNavProps) {

  const categories = [
    { 
      name: 'Sweets', 
      sectionId: 'sweets-section', 
      icon: Sparkles, 
      activeIconColor: 'text-[#5C2E0C]', 
      inactiveIconColor: 'text-[#C9971C]' 
    },
    { 
      name: 'Cakes', 
      sectionId: 'cakes-section', 
      icon: Cake, 
      activeIconColor: 'text-[#5C2E0C]', 
      inactiveIconColor: 'text-[#5C2E0C]/80' 
    },
    { 
      name: 'Hot Puffs', 
      sectionId: 'puffs-section', 
      icon: Flame, 
      activeIconColor: 'text-[#D45B25]', 
      inactiveIconColor: 'text-[#D45B25]' 
    },
    { 
      name: 'Savouries', 
      sectionId: 'savouries-section', 
      icon: Cookie, 
      activeIconColor: 'text-amber-800', 
      inactiveIconColor: 'text-amber-800/85' 
    },
  ];

  return (
    <div className={`sticky z-30 w-full py-2 px-2 sm:px-4 transition-all duration-300 ${!showHeader ? 'top-1 sm:top-2' : isScrolled ? 'top-[44px] sm:top-[50px]' : 'top-[62px] sm:top-[70px]'}`}>
      {/* Outer Capsule Bar */}
      <div className="max-w-3xl mx-auto bg-[#FFFDF9]/95 backdrop-blur-md border border-[#F3EAD8] p-1 rounded-full shadow-[0_12px_40px_rgba(92,46,12,0.05),_0_4px_12px_rgba(92,46,12,0.02)] relative overflow-hidden">
        
        <div 
          className="flex items-center justify-between w-full gap-0.5 min-[360px]:gap-1 sm:gap-2 px-0.5 sm:px-1 relative"
        >
          {categories.map((cat, index) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.sectionId;

            return (
              <React.Fragment key={cat.sectionId}>
                <button
                  onClick={() => onCategorySelect(cat.sectionId)}
                  className="relative flex-1 flex items-center justify-center gap-0.5 min-[360px]:gap-1 sm:gap-2 px-0.5 min-[360px]:px-1.5 min-[400px]:px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] min-[360px]:text-[11px] min-[400px]:text-[12px] sm:text-[13px] font-semibold transition-all duration-300 min-h-[34px] sm:min-h-[38px] cursor-pointer focus:outline-none select-none group"
                >
                  {/* Active background pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBg"
                      className="absolute inset-0 bg-[#F5EAD3]/70 rounded-full shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),_0_2px_4px_rgba(92,46,12,0.02)] border border-[#E9DCBF]/40"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  
                  {/* Icon & Label container */}
                  <span className="relative z-10 flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-1.5 whitespace-nowrap">
                    <Icon 
                      className={`hidden min-[360px]:inline-block w-3 h-3 min-[400px]:w-3.5 min-[400px]:h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${
                        isActive 
                          ? `${cat.activeIconColor} scale-105` 
                          : `${cat.inactiveIconColor} opacity-85 group-hover:scale-110`
                      }`} 
                    />
                    <span 
                      className={`font-serif font-semibold tracking-tight min-[360px]:tracking-wide text-[10px] min-[360px]:text-[11px] min-[400px]:text-[12px] sm:text-[13px] transition-colors duration-300 text-[#5C2E0C] whitespace-nowrap`}
                    >
                      {cat.name}
                    </span>
                  </span>
                </button>

                {/* Subtle vertical divider line, not drawn after the last item */}
                {index < categories.length - 1 && (
                  <div className="h-4 w-[1px] bg-[#5C2E0C]/10 self-center shrink-0 hidden sm:block" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}

