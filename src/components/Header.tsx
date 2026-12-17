import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, Gift } from 'lucide-react';
import logoImg from './Apoorva sweets/apoorva_logo_transparent.png';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onBuildBoxClick: () => void;
  scrollToSection: (id: string) => void;
  isScrolled?: boolean;
  showHeader?: boolean;
}

export default function Header({
  cartItemCount,
  onCartClick,
  onBuildBoxClick,
  scrollToSection,
  isScrolled = false,
  showHeader = true,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Internal scroll direction fallback hook
  const [internalShowHeader, setInternalShowHeader] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setInternalShowHeader(currentScrollY <= 20);
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use parent prop if provided, otherwise fallback to internal state
  const isVisible = showHeader !== undefined ? showHeader : internalShowHeader;

  const navLinks = [
    { name: 'Our Sweets', id: 'sweets-section' },
    { name: 'Cakes', id: 'cakes-section' },
    { name: 'Hot Puffs', id: 'puffs-section' },
    { name: 'Savouries', id: 'savouries-section' },
    { name: 'Box Builder', id: 'box-builder-section' },
    { name: 'Gift Wrapping', id: 'gift-wrapping-section' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-transparent transition-transform duration-300 ease-in-out py-2.5 sm:py-3.5 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between">
            
            {/* Hamburger Menu Icon */}
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-1.5 text-[#5C1B24] hover:text-[#C9971C] transition-colors focus:outline-none rounded-lg min-h-[44px] min-w-[44px] flex items-center justify-start shrink-0 cursor-pointer"
              aria-label="Open menu"
              id="hamburger-menu-btn"
            >
              <Menu className={`transition-all duration-300 stroke-[1.75] ${isScrolled ? 'w-5.5 h-5.5' : 'w-6 h-6 sm:w-7 sm:h-7'}`} />
            </button>

            {/* Shop Name & Logo (Floating on Page Background) */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center justify-center gap-2 sm:gap-3 cursor-pointer select-none group mx-auto"
              style={{ marginLeft: '23.4125px' }}
            >
              {/* Logo Emblem */}
              <div className="shrink-0 flex items-center justify-center relative">
                <img 
                  src={logoImg} 
                  alt="Apoorva Sweets Logo" 
                  className={`relative z-10 object-contain transition-all duration-300 group-hover:scale-105 ${
                    isScrolled ? 'h-7 sm:h-8 w-auto' : 'h-9 sm:h-11 w-auto'
                  }`} 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Minimal Centered Title and Tagline */}
              <div className="flex flex-col items-center justify-center text-center">
                <h1 className={`font-serif font-medium text-[#5C1B24] tracking-tight leading-none transition-all duration-300 ${
                  isScrolled ? 'text-base sm:text-lg' : 'text-lg sm:text-2xl'
                }`}>
                  Apoorva Sweets
                </h1>
                <p className={`font-sans font-medium uppercase tracking-[0.24em] text-[#C9971C]/85 transition-all duration-300 ${
                  isScrolled ? 'text-[7px] sm:text-[8px] mt-0.5' : 'text-[8px] sm:text-[9.5px] mt-0.5'
                }`}>
                  FESTIVE DELIGHTS
                </p>
              </div>
            </div>

            {/* Shopping Cart Icon with Badge */}
            <button
              onClick={onCartClick}
              className="relative p-1.5 text-[#5C1B24] hover:text-[#C9971C] transition-transform active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-end shrink-0 cursor-pointer"
              aria-label="View Cart"
              id="header-cart-btn"
            >
              <ShoppingCart className={`text-[#5C1B24] transition-all duration-300 stroke-[1.75] ${isScrolled ? 'w-5.5 h-5.5' : 'w-6 h-6 sm:w-7 sm:h-7'}`} />
              {cartItemCount > 0 && (
                <span className={`absolute bg-[#C9971C] text-white font-bold rounded-full flex items-center justify-center shadow-md animate-bounce border border-[#FAF6EE] transition-all duration-300 ${
                  isScrolled ? 'w-4.5 h-4.5 -top-0.5 right-0 text-[9px]' : 'w-5 h-5 -top-1 -right-0.5 text-[10px]'
                }`}>
                  {cartItemCount}
                </span>
              )}
            </button>

          </div>
        </div>
      </header>

      {/* Slide-in Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 bg-black/60 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      >
        <div
          className={`fixed top-0 left-0 bottom-0 w-4/5 max-w-xs bg-[#FDF6E9] shadow-2xl p-6 transition-transform duration-300 flex flex-col justify-between border-r border-[#C9971C]/20 ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            {/* Header of Menu */}
            <div className="flex items-center justify-between pb-6 border-b border-[#C9971C]/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                  <img 
                    src={logoImg} 
                    alt="Apoorva Sweets Logo" 
                    className="w-full h-full object-contain" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="font-serif text-lg font-bold text-[#5C2E0C]">Apoorva Sweets</span>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-[#5C2E0C] hover:text-[#C9971C] rounded-full min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close menu"
                id="close-menu-btn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="mt-8 flex flex-col gap-5">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left font-sans text-base font-semibold text-[#5C2E0C]/90 hover:text-[#C9971C] py-2 transition-colors border-b border-dashed border-[#C9971C]/10"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Call to Action at Bottom of Drawer */}
          <div className="mt-auto pt-6 border-t border-[#C9971C]/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setIsMenuOpen(false);
                onBuildBoxClick();
              }}
              className="w-full bg-gold-gradient text-white font-sans font-bold py-3 px-4 rounded-xl shadow-md active:scale-95 hover:brightness-110 transition-all text-center flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <Gift className="w-4 h-4" />
              Build Your Own Box
            </button>
            <div className="text-center text-[10px] text-[#5C2E0C]/60 mt-2">
              © 2026 Apoorva Sweets
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
