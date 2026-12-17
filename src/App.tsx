/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Gift, ArrowRight, ChevronRight, ChevronLeft, Star, Flame, Minus, Plus, ShoppingBag, Heart, Award, X } from 'lucide-react';
import { Product, ProductCategory, CartItem, GiftWrapOption } from './types';
import { PRODUCTS, GIFT_WRAPS } from './data';

// Component Imports
import bgTexture from './assets/images/cream_bg_texture_1783838434908.jpg';
import Header from './components/Header';
import CategoryNav from './components/CategoryNav';
import PromoVideoBanner from './components/PromoVideoBanner';
import CustomBoxBuilder from './components/CustomBoxBuilder';
import CakeSelectorModal from './components/CakeSelectorModal';
import CartDrawer from './components/CartDrawer';
import PremiumCreamBackground from './components/PremiumCreamBackground';
import { ImageWithLoader } from './components/ImageWithLoader';

export default function App() {
  // Global React States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeSection, setActiveSection] = useState<string>('sweets-section');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [showHeader, setShowHeader] = useState<boolean>(true);
  const lastScrollY = useRef<number>(0);
  
  // Modal control states
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isMiniCartDismissed, setIsMiniCartDismissed] = useState<boolean>(false);
  const [isBoxBuilderOpen, setIsBoxBuilderOpen] = useState<boolean>(false);
  const [selectedCake, setSelectedCake] = useState<Product | null>(null);
  const [selectedCakeSize, setSelectedCakeSize] = useState<string>('');
  const [selectedCakeQuantity, setSelectedCakeQuantity] = useState<number>(1);

  // Stand-alone Gift Wrap Selection
  const [standaloneWrap, setStandaloneWrap] = useState<GiftWrapOption>(GIFT_WRAPS[0]);

  // Product purchase quantities and sizes (local tracker to prevent multi-file cross re-render)
  const [sweetWeights, setSweetWeights] = useState<Record<string, number>>({}); // id -> weight in grams
  const [sweetQuantities, setSweetQuantities] = useState<Record<string, number>>({}); // id -> qty
  
  const [savouryWeights, setSavouryWeights] = useState<Record<string, number>>({}); // id -> weight in grams
  const [savouryQuantities, setSavouryQuantities] = useState<Record<string, number>>({}); // id -> qty

  const [puffQuantities, setPuffQuantities] = useState<Record<string, number>>({}); // id -> qty
  const [cakeSizes, setCakeSizes] = useState<Record<string, string>>({}); // id -> selected size
  const [cakeQuantities, setCakeQuantities] = useState<Record<string, number>>({}); // id -> qty

  // Cart animation pulse badge
  const [cartPulse, setCartPulse] = useState<boolean>(false);

  // Subcategory filters state
  const [sweetSubFilter, setSweetSubFilter] = useState<string>('all');
  const [cakeSubFilter, setCakeSubFilter] = useState<string>('all');

  // Filter categories
  const sweetsList = PRODUCTS.filter((p) => p.category === ProductCategory.SWEETS);
  const cakesList = PRODUCTS.filter((p) => p.category === ProductCategory.CAKES);
  const puffsList = PRODUCTS.filter((p) => p.category === ProductCategory.PUFFS);
  const savouriesList = PRODUCTS.filter((p) => p.category === ProductCategory.SAVOURIES);

  const filteredSweetsList = sweetSubFilter === 'all'
    ? sweetsList
    : sweetsList.filter((p) => p.subCategory === sweetSubFilter);

  const filteredCakesList = cakeSubFilter === 'all'
    ? cakesList
    : cakesList.filter((p) => p.subCategory === cakeSubFilter);

  // Initialize helper states
  useEffect(() => {
    const sw: Record<string, number> = {};
    const sq: Record<string, number> = {};
    sweetsList.forEach((s) => {
      sw[s.id] = s.weightGrams || 250;
      sq[s.id] = 1;
    });
    setSweetWeights(sw);
    setSweetQuantities(sq);

    const saw: Record<string, number> = {};
    const saq: Record<string, number> = {};
    savouriesList.forEach((s) => {
      saw[s.id] = s.weightGrams || 200;
      saq[s.id] = 1;
    });
    setSavouryWeights(saw);
    setSavouryQuantities(saq);

    const pq: Record<string, number> = {};
    puffsList.forEach((p) => {
      pq[p.id] = 1;
    });
    setPuffQuantities(pq);

    const csz: Record<string, string> = {};
    const cq: Record<string, number> = {};
    cakesList.forEach((c) => {
      csz[c.id] = c.sizes && c.sizes.length > 0 ? c.sizes[0] : '';
      cq[c.id] = 1;
    });
    setCakeSizes(csz);
    setCakeQuantities(cq);
  }, []);

  // Intersection Observer / Scroll spy to keep Nav Pill Highlight in Sync
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Track scrolled state for Header and Navigation collapse
      setIsScrolled(currentScrollY > 20);

      // Hide Header when scrolling down/away, show only when back at top (home position)
      setShowHeader(currentScrollY <= 20);
      lastScrollY.current = currentScrollY;

      const sections = [
        'sweets-section',
        'cakes-section',
        'puffs-section',
        'savouries-section',
      ];

      const scrollPos = currentScrollY + 180;
      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -120; // accommodate sticky header & navigation bar
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  // Cart operations
  const handleAddToCart = (item: CartItem) => {
    setIsMiniCartDismissed(false);
    setCart((prev) => {
      // Find matches for same products (with same options, size/flavor)
      const existingIdx = prev.findIndex((ci) => {
        if (ci.isCustomBox && item.isCustomBox) return false; // always keep custom boxes separated
        if (ci.product?.id !== item.product?.id) return false;
        
        // Match cake options
        if (ci.selectedCakeOptions && item.selectedCakeOptions) {
          return (
            ci.selectedCakeOptions.flavor === item.selectedCakeOptions.flavor &&
            ci.selectedCakeOptions.size === item.selectedCakeOptions.size
          );
        }
        
        // Match standard weights
        if (ci.selectedWeightGrams && item.selectedWeightGrams) {
          return ci.selectedWeightGrams === item.selectedWeightGrams;
        }

        return true;
      });

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += item.quantity;
        return updated;
      }
      return [...prev, item];
    });

    // Trigger feedback pulse
    setCartPulse(true);
    setTimeout(() => setCartPulse(false), 800);
  };

  const handleUpdateCartQuantity = (id: string, newQty: number) => {
    if (newQty < 1) return;
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartTotalAmount = cart.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0);
  const cartTotalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Sweet/Savoury Quantity helpers
  const adjustSweetQty = (id: string, dir: 'up' | 'down') => {
    setSweetQuantities((prev) => {
      const current = prev[id] || 1;
      const next = dir === 'up' ? current + 1 : Math.max(1, current - 1);
      return { ...prev, [id]: next };
    });
  };

  const adjustSavouryQty = (id: string, dir: 'up' | 'down') => {
    setSavouryQuantities((prev) => {
      const current = prev[id] || 1;
      const next = dir === 'up' ? current + 1 : Math.max(1, current - 1);
      return { ...prev, [id]: next };
    });
  };

  const adjustPuffQty = (id: string, dir: 'up' | 'down') => {
    setPuffQuantities((prev) => {
      const current = prev[id] || 1;
      const next = dir === 'up' ? current + 1 : Math.max(1, current - 1);
      return { ...prev, [id]: next };
    });
  };

  const adjustCakeQty = (id: string, dir: 'up' | 'down') => {
    setCakeQuantities((prev) => {
      const current = prev[id] || 1;
      const next = dir === 'up' ? current + 1 : Math.max(1, current - 1);
      return { ...prev, [id]: next };
    });
  };

  // Add Sweet to Order
  const addSweetToCart = (product: Product) => {
    const weightOptions = product.weightOptions || [250, 500, 1000];
    const weight = sweetWeights[product.id] || weightOptions[0];
    const qty = sweetQuantities[product.id] || 1;
    
    // Calculate price based on selected weight choice relative to standard base weight (250g)
    const baseWeight = product.weightGrams || 250;
    const pricePerUnit = (weight / baseWeight) * product.price;

    const cartItem: CartItem = {
      id: `${product.id}-${weight}`,
      product,
      isCustomBox: false,
      selectedWeightGrams: weight,
      quantity: qty,
      pricePerUnit,
    };

    handleAddToCart(cartItem);
    
    // reset local counter
    setSweetQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  // Add Savoury to Order
  const addSavouryToCart = (product: Product) => {
    const weightOptions = product.weightOptions || [200, 400, 1000];
    const weight = savouryWeights[product.id] || weightOptions[0];
    const qty = savouryQuantities[product.id] || 1;
    
    // Calculate price based on weight relative to base weight (200g)
    const baseWeight = product.weightGrams || 200;
    const pricePerUnit = (weight / baseWeight) * product.price;

    const cartItem: CartItem = {
      id: `${product.id}-${weight}`,
      product,
      isCustomBox: false,
      selectedWeightGrams: weight,
      quantity: qty,
      pricePerUnit,
    };

    handleAddToCart(cartItem);

    // reset local counter
    setSavouryQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  // Add Puff to Order
  const addPuffToCart = (product: Product) => {
    const qty = puffQuantities[product.id] || 1;
    const cartItem: CartItem = {
      id: product.id,
      product,
      isCustomBox: false,
      quantity: qty,
      pricePerUnit: product.price,
    };

    handleAddToCart(cartItem);

    // reset counter
    setPuffQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  // Add Piece Cake to Order
  const addPieceCakeToCart = (product: Product) => {
    const qty = cakeQuantities[product.id] || 1;
    const cartItem: CartItem = {
      id: product.id,
      product,
      isCustomBox: false,
      quantity: qty,
      pricePerUnit: product.price,
    };
    handleAddToCart(cartItem);

    // reset counter
    setCakeQuantities((prev) => ({ ...prev, [product.id]: 1 }));
  };

  // Stand-alone Gift Wrap Choice: initiates custom box builder with pre-selected gift wrap
  const handleBuildBoxWithWrap = (wrap: GiftWrapOption) => {
    setStandaloneWrap(wrap);
    setIsBoxBuilderOpen(true);
  };

  // Open customizer modal with current selection from card
  const handleOpenCakeCustomizer = (product: Product) => {
    const size = cakeSizes[product.id] || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : '');
    const qty = cakeQuantities[product.id] || 1;
    setSelectedCakeSize(size);
    setSelectedCakeQuantity(qty);
    setSelectedCake(product);
  };

  // Diya gold ornament vector
  const GoldDivider = () => (
    <div className="flex items-center justify-center gap-3 my-3">
      <div className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[#C9971C] to-[#C9971C]" />
      <svg className="w-5 h-5 text-[#C9971C] animate-pulse" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C11.5 4 10 5.5 10 7.5c0 1.5 1 2.5 2 2.5s2-1 2-2.5c0-2-1.5-3.5-2-5.5zm0 18c-3.87 0-7-2.63-7-6 0-1.87 1.12-3.5 2.87-4.5h8.26c1.75 1 2.87 2.63 2.87 4.5 0 3.37-3.13 6-7 6z" />
      </svg>
      <div className="h-[1px] w-14 bg-gradient-to-l from-transparent via-[#C9971C] to-[#C9971C]" />
    </div>
  );

  return (
    <div className="min-h-screen text-[#5C2E0C] font-sans relative pb-28">
      {/* Dynamic Animated Premium Background */}
      <PremiumCreamBackground />

      {/* 1. Header Component */}
      <Header
        cartItemCount={cartTotalItemsCount}
        onCartClick={() => setIsCartOpen(true)}
        onBuildBoxClick={() => setIsBoxBuilderOpen(true)}
        scrollToSection={scrollToSection}
        isScrolled={isScrolled}
        showHeader={showHeader}
      />

      {/* Split Desktop Layout Container */}
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-12 lg:gap-10 px-4 sm:px-6 lg:px-8 mt-4">
        
        {/* Left Branding Panel (Desktop Only) */}
        <div className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 mt-8 space-y-8 shrink-0 self-start">
          <h2 className="serif text-7xl font-bold text-[#5C2E0C] leading-tight">
            Apoorva<br />
            <span className="text-[#C9971C]">Sweets</span>
          </h2>
          <p className="text-xl text-[#5C2E0C] opacity-80 leading-relaxed max-w-sm">
            Traditional Indian sweets crafted with purity and love, now delivered to your doorstep in premium festive boxes.
          </p>
          <div className="flex gap-4 pt-4">
            <div className="p-6 bg-white border border-[#C9971C] rounded-2xl flex-1 shadow-sm">
              <div className="text-[#C9971C] text-2xl mb-2">✦</div>
              <h3 className="serif font-bold text-[#5C2E0C]">Pure Ingredients</h3>
              <p className="text-xs mt-1 text-[#5C2E0C]/60">Sourced directly from organic farms</p>
            </div>
            <div className="p-6 bg-white border border-[#C9971C] rounded-2xl flex-1 shadow-sm">
              <div className="text-[#C9971C] text-2xl mb-2">✦</div>
              <h3 className="serif font-bold text-[#5C2E0C]">Fast Delivery</h3>
              <p className="text-xs mt-1 text-[#5C2E0C]/60">Same day delivery in Bengaluru</p>
            </div>
          </div>
        </div>

        {/* Right Main Interactive App Column */}
        <div className="lg:col-span-8 min-w-0">

          {/* 3. Category Quick-Nav Bar */}
          <CategoryNav activeCategory={activeSection} onCategorySelect={scrollToSection} isScrolled={isScrolled} showHeader={showHeader} />

          {/* Promotional Video Banner Section */}
          <PromoVideoBanner onBannerClick={() => scrollToSection('sweets-section')} />

          {/* 4. Sweets Showcase Section */}
          <section id="sweets-section" className="scroll-mt-32 px-1 py-8">
            <div className="text-center mb-6">
              <GoldDivider />
              <h3 className="font-serif text-2xl font-black text-[#5C2E0C]">Our Signature Sweets</h3>
              <p className="text-xs text-[#C9971C] font-semibold mt-1 uppercase tracking-wider">
                Pure Desi Ghee preparation with premium cashew and almond bases
              </p>
            </div>

            {/* Sub-category selector */}
            <div className="flex justify-center mb-6 px-2 sm:px-4">
              <div className="grid grid-cols-3 w-full max-w-md p-1 bg-[#FFFDF9]/80 backdrop-blur-md rounded-full border border-[#C9971C]/30 shadow-[0_4px_20px_rgba(201,151,28,0.15)] gap-1">
                {[
                  { name: 'All Sweets', value: 'all' },
                  { name: 'Special Sweets', value: 'Special sweets' },
                  { name: 'Bengali Sweets', value: 'Bengali sweets' }
                ].map((tab) => {
                  const isActive = sweetSubFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      onClick={() => setSweetSubFilter(tab.value)}
                      className={`w-full px-1 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-tight sm:tracking-wide transition-all duration-200 cursor-pointer h-9 flex items-center justify-center text-center ${
                        isActive
                          ? 'bg-[#5C2E0C] text-white shadow-xs font-serif'
                          : 'text-[#5C2E0C]/75 hover:text-[#5C2E0C] hover:bg-[#FDF6E9]/50'
                      }`}
                    >
                      <span className="truncate">{tab.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2-column grid on mobile, 3-column or 4-column on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {filteredSweetsList.map((product) => {
                const weightOptions = product.weightOptions || [250, 500, 1000];
                const selectedWeight = sweetWeights[product.id] || weightOptions[0];
                const selectedQty = sweetQuantities[product.id] || 1;
                const baseWeight = product.weightGrams || 250;
                
                // compute live price for weight
                const computedPrice = Math.round((selectedWeight / baseWeight) * product.price);

                return (
                  <div
                    key={product.id}
                    className="bg-white/80 backdrop-blur-md rounded-[24px] border border-[#C9971C]/25 shadow-[0_8px_25px_rgba(201,151,28,0.12)] hover:shadow-[0_12px_32px_rgba(201,151,28,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-0.5"
                  >
                    <div className="relative">
                      <ImageWithLoader
                        src={product.image}
                        alt={product.name}
                        containerClassName="w-full h-28 sm:h-32"
                        className="group-hover:scale-105"
                      />
                      {product.badge && (
                        <span className="absolute top-1.5 left-1.5 bg-[#5C2E0C] text-[#FFFDF9] text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-xs">
                          {product.badge}
                        </span>
                      )}
                      {product.rating && (
                        <div className="absolute top-1.5 right-1.5 bg-white/95 border border-[#C9971C]/15 px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs text-[10px] font-bold text-[#5C2E0C]">
                          <Star className="w-2.5 h-2.5 fill-[#DCA733] text-[#DCA733]" />
                          <span>{product.rating}</span>
                        </div>
                      )}
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-0.5">
                        <h4 className="font-serif text-[13px] sm:text-[14px] font-extrabold text-[#5C2E0C] leading-tight line-clamp-1">
                          {product.name}
                        </h4>
                      </div>

                      {/* Weight chips selection */}
                      <div className="space-y-1">
                        <div className="grid grid-cols-3 gap-1">
                          {weightOptions.map((w) => {
                            const isSel = selectedWeight === w;
                            return (
                              <button
                                key={w}
                                onClick={() =>
                                  setSweetWeights((prev) => ({ ...prev, [product.id]: w }))
                                }
                                className={`w-full h-7 px-0.5 text-[9px] sm:text-[9.5px] font-bold rounded-lg border transition-all cursor-pointer flex items-center justify-center min-w-0 text-center leading-none ${
                                  isSel
                                    ? 'bg-[#5C2E0C] text-white border-[#5C2E0C] shadow-2xs'
                                    : 'bg-[#FDF6E9]/50 border-[#C9971C]/20 text-[#5C2E0C] hover:bg-[#FDF6E9]'
                                }`}
                              >
                                <span className="truncate">{w >= 1000 ? '1 kg' : `${w}g`}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Price and Quantity Selector + Add to Order */}
                      <div className="space-y-1.5 pt-1.5 border-t border-dashed border-[#C9971C]/10">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-[#5C2E0C]/60 font-semibold">Total price</span>
                          <span className="font-mono text-xs sm:text-sm font-black text-[#5C2E0C]">
                            ₹{computedPrice * selectedQty}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 w-full min-w-0">
                          {/* +/- Qty */}
                          <div className="flex items-center justify-between border border-[#C9971C]/25 rounded-lg bg-[#FDF6E9]/40 p-0.5 shrink-0 h-7 w-[68px] sm:w-[72px]">
                            <button
                              onClick={() => adjustSweetQty(product.id, 'down')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                            <span className="text-[10px] font-bold font-mono text-[#5C2E0C] text-center select-none">
                              {selectedQty}
                            </span>
                            <button
                              onClick={() => adjustSweetQty(product.id, 'up')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                          </div>

                          <button
                            onClick={() => addSweetToCart(product)}
                            className="flex-1 min-w-0 h-7 px-2 bg-[#DCA733] hover:bg-[#C9971C] text-[#5C2E0C] text-[10.5px] font-extrabold rounded-lg shadow-2xs active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap overflow-hidden"
                            id={`add-sweet-${product.id}`}
                          >
                            <Plus className="w-3 h-3 shrink-0" />
                            <span className="truncate">Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. Cakes Showcase Section */}
          <section id="cakes-section" className="scroll-mt-32 px-1 py-8">
            <div className="text-center mb-6">
              <GoldDivider />
              <h3 className="font-serif text-2xl font-black text-[#5C2E0C]">Our Cakes & Slices</h3>
              <p className="text-xs text-[#C9971C] font-semibold mt-1 uppercase tracking-wider">
                Premium Indian Fusion Eggless cakes baked fresh daily
              </p>
            </div>

            {/* Sub-category selector */}
            <div className="flex justify-center mb-6 px-2 sm:px-4">
              <div className="grid grid-cols-3 w-full max-w-md p-1 bg-[#FFFDF9]/80 backdrop-blur-md rounded-full border border-[#C9971C]/30 shadow-[0_4px_20px_rgba(201,151,28,0.15)] gap-1">
                {[
                  { name: 'All Cakes', value: 'all' },
                  { name: 'Celebration Cakes', value: 'Cake items' },
                  { name: 'Piece Cakes', value: 'Piece cake' }
                ].map((tab) => {
                  const isActive = cakeSubFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      onClick={() => setCakeSubFilter(tab.value)}
                      className={`w-full px-1 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-tight sm:tracking-wide transition-all duration-200 cursor-pointer h-9 flex items-center justify-center text-center ${
                        isActive
                          ? 'bg-[#5C2E0C] text-white shadow-xs font-serif'
                          : 'text-[#5C2E0C]/75 hover:text-[#5C2E0C] hover:bg-[#FDF6E9]/50'
                      }`}
                    >
                      <span className="truncate">{tab.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2-column grid on mobile, 3-column on desktop matching Sweets */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {filteredCakesList.map((cake) => {
                const isPieceCake = cake.subCategory === 'Piece cake';
                const sizeOptions = cake.sizes || ['0.5 kg', '1.0 kg', '2.0 kg'];
                const selectedSize = cakeSizes[cake.id] || sizeOptions[0];
                const selectedQty = cakeQuantities[cake.id] || 1;

                // compute live price
                const getMultiplier = (size: string) => {
                  if (size.includes('1.0') || size.includes('1 kg')) return 1.8;
                  if (size.includes('2.0') || size.includes('2 kg')) return 3.4;
                  return 1.0;
                };

                const unitPrice = isPieceCake ? cake.price : Math.round(cake.price * getMultiplier(selectedSize));
                const computedPrice = unitPrice * selectedQty;

                return (
                  <div
                    key={cake.id}
                    className="bg-white/80 backdrop-blur-md rounded-[24px] border border-[#C9971C]/25 shadow-[0_8px_25px_rgba(201,151,28,0.12)] hover:shadow-[0_12px_32px_rgba(201,151,28,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-0.5"
                  >
                    <div className="relative">
                      <ImageWithLoader
                        src={cake.image}
                        alt={cake.name}
                        containerClassName="w-full h-28 sm:h-32"
                        className="group-hover:scale-105"
                      />
                      {(cake.badge || isPieceCake) && (
                        <span className="absolute top-1.5 left-1.5 bg-[#5C2E0C] text-[#FFFDF9] text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-xs">
                          {cake.badge || (isPieceCake ? 'Fresh Slice' : 'Eggless')}
                        </span>
                      )}
                      {cake.rating && (
                        <div className="absolute top-1.5 right-1.5 bg-white/95 border border-[#C9971C]/15 px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-xs text-[10px] font-bold text-[#5C2E0C]">
                          <Star className="w-2.5 h-2.5 fill-[#DCA733] text-[#DCA733]" />
                          <span>{cake.rating}</span>
                        </div>
                      )}
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-0.5">
                        <h4 className="font-serif text-[13px] sm:text-[14px] font-extrabold text-[#5C2E0C] leading-tight line-clamp-1">
                          {cake.name}
                        </h4>
                      </div>

                      {/* Weight/Size chips selection */}
                      {!isPieceCake && (
                        <div className="space-y-1">
                          <div className="grid grid-cols-3 gap-1">
                            {sizeOptions.map((sz) => {
                              const isSel = selectedSize === sz;
                              return (
                                <button
                                  key={sz}
                                  onClick={() =>
                                    setCakeSizes((prev) => ({ ...prev, [cake.id]: sz }))
                                  }
                                  className={`w-full h-7 px-0.5 text-[9px] sm:text-[9.5px] font-bold rounded-lg border transition-all cursor-pointer flex items-center justify-center min-w-0 text-center leading-none ${
                                    isSel
                                      ? 'bg-[#5C2E0C] text-white border-[#5C2E0C] shadow-2xs'
                                      : 'bg-[#FDF6E9]/50 border-[#C9971C]/20 text-[#5C2E0C] hover:bg-[#FDF6E9]'
                                  }`}
                                >
                                  <span className="truncate">{sz}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Price and Quantity Selector + Add to Order */}
                      <div className="space-y-1.5 pt-1.5 border-t border-dashed border-[#C9971C]/10">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-[#5C2E0C]/60 font-semibold">
                            {isPieceCake ? 'Total price' : 'Est. price'}
                          </span>
                          <span className="font-mono text-xs sm:text-sm font-black text-[#5C2E0C]">
                            ₹{computedPrice}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 w-full min-w-0">
                          {/* +/- Qty */}
                          <div className="flex items-center justify-between border border-[#C9971C]/25 rounded-lg bg-[#FDF6E9]/40 p-0.5 shrink-0 h-7 w-[68px] sm:w-[72px]">
                            <button
                              onClick={() => adjustCakeQty(cake.id, 'down')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                            <span className="text-[10px] font-bold font-mono text-[#5C2E0C] text-center select-none">
                              {selectedQty}
                            </span>
                            <button
                              onClick={() => adjustCakeQty(cake.id, 'up')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                          </div>

                          {isPieceCake ? (
                            <button
                              onClick={() => addPieceCakeToCart(cake)}
                              className="flex-1 min-w-0 h-7 px-2 bg-[#DCA733] hover:bg-[#C9971C] text-[#5C2E0C] text-[10.5px] font-extrabold rounded-lg shadow-2xs active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap overflow-hidden"
                              id={`add-piece-cake-${cake.id}`}
                            >
                              <Plus className="w-3 h-3 shrink-0" />
                              <span className="truncate">Add</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleOpenCakeCustomizer(cake)}
                              className="flex-1 min-w-0 h-7 px-2 bg-[#DCA733] hover:bg-[#C9971C] text-[#5C2E0C] text-[10.5px] font-extrabold rounded-lg shadow-2xs active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap overflow-hidden"
                              id={`customize-cake-${cake.id}`}
                            >
                              <Sparkles className="w-3 h-3 fill-current shrink-0" />
                              <span className="truncate">Custom</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 6. Hot Puffs Section */}
          <section id="puffs-section" className="scroll-mt-32 py-8">
            <div className="text-center mb-6">
              <GoldDivider />
              <h3 className="font-serif text-2xl font-black text-[#5C2E0C]">Freshly Baked Hot Puffs</h3>
              <p className="text-xs text-[#C9971C] font-semibold mt-1 uppercase tracking-wider">
                Warm, multi-layered crispy local snacks served daily from 4:00 PM
              </p>
            </div>

            {/* Puffs grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {puffsList.map((puff) => {
                const qty = puffQuantities[puff.id] || 1;

                return (
                  <div
                    key={puff.id}
                    className="bg-white/80 backdrop-blur-md rounded-[24px] border border-[#C9971C]/25 shadow-[0_8px_25px_rgba(201,151,28,0.12)] hover:shadow-[0_12px_32px_rgba(201,151,28,0.22)] transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-0.5"
                  >
                    <div className="relative">
                      <ImageWithLoader
                        src={puff.image}
                        alt={puff.name}
                        containerClassName="w-full h-28 sm:h-32"
                        className="group-hover:scale-105"
                      />
                      <span className="absolute top-1.5 left-1.5 bg-[#5C2E0C] text-[#FFFDF9] text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-xs flex items-center gap-0.5">
                        <Flame className="w-2.5 h-2.5 fill-orange-400 text-orange-400" />
                        {puff.badge || 'Fresh Hot'}
                      </span>
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-0.5">
                        <h4 className="font-serif text-[13px] sm:text-[14px] font-extrabold text-[#5C2E0C] leading-tight line-clamp-1">
                          {puff.name}
                        </h4>
                      </div>

                      <div className="space-y-1.5 pt-1.5 border-t border-dashed border-[#C9971C]/10">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-[#5C2E0C]/60 font-semibold">Total price</span>
                          <span className="font-mono text-xs sm:text-sm font-black text-[#5C2E0C]">
                            ₹{puff.price * qty}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 w-full min-w-0">
                          <div className="flex items-center justify-between border border-[#C9971C]/25 rounded-lg bg-[#FDF6E9]/40 p-0.5 shrink-0 h-7 w-[68px] sm:w-[72px]">
                            <button
                              onClick={() => adjustPuffQty(puff.id, 'down')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                            <span className="text-[10px] font-bold font-mono text-[#5C2E0C] text-center select-none">
                              {qty}
                            </span>
                            <button
                              onClick={() => adjustPuffQty(puff.id, 'up')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                          </div>

                          <button
                            onClick={() => addPuffToCart(puff)}
                            className="flex-1 min-w-0 h-7 px-2 bg-[#DCA733] hover:bg-[#C9971C] text-[#5C2E0C] text-[10.5px] font-extrabold rounded-lg shadow-2xs active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap overflow-hidden"
                            id={`add-puff-${puff.id}`}
                          >
                            <Plus className="w-3 h-3 shrink-0" />
                            <span className="truncate">Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 7. Savouries & Mixtures Showcase Section */}
          <section id="savouries-section" className="scroll-mt-32 py-8">
            <div className="text-center mb-6">
              <GoldDivider />
              <h3 className="font-serif text-2xl font-black text-[#5C2E0C]">Savouries & Traditional Mixtures</h3>
              <p className="text-xs text-[#C9971C] font-semibold mt-1 uppercase tracking-wider">
                Crispy, spicy snacks spiced with stone-ground chili powder & pure butter
              </p>
            </div>

            {/* 2-column grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {savouriesList.map((product) => {
                const weightOptions = product.weightOptions || [200, 400, 1000];
                const selectedWeight = savouryWeights[product.id] || weightOptions[0];
                const selectedQty = savouryQuantities[product.id] || 1;
                const baseWeight = product.weightGrams || 200;
                
                // compute price
                const computedPrice = Math.round((selectedWeight / baseWeight) * product.price);

                return (
                  <div
                    key={product.id}
                    className="bg-white/80 backdrop-blur-md rounded-[24px] border border-[#C9971C]/25 shadow-[0_8px_25px_rgba(201,151,28,0.12)] hover:shadow-[0_12px_32px_rgba(201,151,28,0.22)] flex flex-col justify-between overflow-hidden group hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <div className="relative">
                      <ImageWithLoader
                        src={product.image}
                        alt={product.name}
                        containerClassName="w-full h-28 sm:h-32"
                        className="group-hover:scale-105"
                      />
                      {product.badge && (
                        <span className="absolute top-1.5 left-1.5 bg-[#5C2E0C] text-[#FFFDF9] text-[9px] font-bold px-2 py-0.5 rounded-lg shadow-xs">
                          {product.badge}
                        </span>
                      )}
                      {/* Spice level indicators */}
                      {product.tags && product.tags.length > 0 && (
                        <span className="absolute top-1.5 right-1.5 bg-red-50 text-red-700 text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5 border border-red-200 shadow-xs">
                          {product.tags.includes('Spicy') ? '🌶️ Spicy' : '🧈 Mild'}
                        </span>
                      )}
                    </div>

                    <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2">
                      <div className="space-y-0.5">
                        <h4 className="font-serif text-[13px] sm:text-[14px] font-extrabold text-[#5C2E0C] leading-tight truncate">
                          {product.name}
                        </h4>
                      </div>

                      {/* Weight choices */}
                      <div className="space-y-1">
                        <div className="grid grid-cols-3 gap-1">
                          {weightOptions.map((w) => {
                            const isSel = selectedWeight === w;
                            return (
                              <button
                                key={w}
                                onClick={() =>
                                  setSavouryWeights((prev) => ({ ...prev, [product.id]: w }))
                                }
                                className={`w-full h-7 px-0.5 text-[9px] sm:text-[9.5px] font-bold rounded-lg border transition-all cursor-pointer flex items-center justify-center min-w-0 text-center leading-none ${
                                  isSel
                                    ? 'bg-[#5C2E0C] text-white border-[#5C2E0C] shadow-2xs'
                                    : 'bg-[#FDF6E9]/50 border-[#C9971C]/20 text-[#5C2E0C] hover:bg-[#FDF6E9]'
                                }`}
                              >
                                <span className="truncate">{w >= 1000 ? '1 kg' : `${w}g`}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Pricing and Action */}
                      <div className="space-y-1.5 pt-1.5 border-t border-dashed border-[#C9971C]/10">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-[#5C2E0C]/60 font-semibold">Total price</span>
                          <span className="font-mono text-xs sm:text-sm font-black text-[#5C2E0C]">
                            ₹{computedPrice * selectedQty}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 w-full min-w-0">
                          {/* +/- Qty */}
                          <div className="flex items-center justify-between border border-[#C9971C]/25 rounded-lg bg-[#FDF6E9]/40 p-0.5 shrink-0 h-7 w-[68px] sm:w-[72px]">
                            <button
                              onClick={() => adjustSavouryQty(product.id, 'down')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                            <span className="text-[10px] font-bold font-mono text-[#5C2E0C] text-center select-none">
                              {selectedQty}
                            </span>
                            <button
                              onClick={() => adjustSavouryQty(product.id, 'up')}
                              className="w-5 h-5 flex items-center justify-center rounded text-[#5C2E0C] hover:bg-amber-100/60 active:scale-95 transition-all cursor-pointer shrink-0"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-2.5 h-2.5 shrink-0" />
                            </button>
                          </div>

                          <button
                            onClick={() => addSavouryToCart(product)}
                            className="flex-1 min-w-0 h-7 px-2 bg-[#DCA733] hover:bg-[#C9971C] text-[#5C2E0C] text-[10.5px] font-extrabold rounded-lg shadow-2xs active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap overflow-hidden"
                            id={`add-savoury-${product.id}`}
                          >
                            <Plus className="w-3 h-3 shrink-0" />
                            <span className="truncate">Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 9. Stand-alone Gift Wrap Selector Section */}
          <section id="gift-wrapping-section" className="scroll-mt-32 px-1 py-8 bg-amber-100/30 rounded-3xl border border-[#C9971C]/15 my-8">
            <div className="text-center mb-6">
              <GoldDivider />
              <h3 className="font-serif text-2xl font-black text-[#5C2E0C]">Artisanal Gift Wrapping</h3>
              <p className="text-xs text-[#C9971C] font-semibold mt-1 uppercase tracking-wider">
                Premium hand-wrapped papers for elegant festive gifting presentation
              </p>
            </div>

            {/* 3 Gift Wraps side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {GIFT_WRAPS.map((wrap) => {
                const isSelected = standaloneWrap.id === wrap.id;

                return (
                  <div
                    key={wrap.id}
                    onClick={() => setStandaloneWrap(wrap)}
                    className={`cursor-pointer p-5 bg-white rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between space-y-4 ${
                      isSelected
                        ? 'border-[#C9971C] shadow-md scale-102 ring-1 ring-[#C9971C]/40'
                        : 'border-[#C9971C]/15 hover:border-[#C9971C]/35'
                    }`}
                  >
                    {/* Wrap preview image bar */}
                    <div className={`w-full h-24 rounded-2xl ${wrap.colorClass} shadow-inner border border-white/30 flex items-center justify-center relative overflow-hidden`}>
                      {/* Decorative golden geometric ribbon */}
                      <div className="absolute inset-0 bg-radial-gradient(from center, transparent, rgba(0,0,0,0.15))" />
                      <div className="w-full h-4 bg-yellow-400/80 absolute transform rotate-12 shadow-sm flex items-center justify-center">
                        <span className="text-[8px] uppercase tracking-widest text-[#5C2E0C] font-extrabold">Apoorva Sweets</span>
                      </div>
                      <Gift className="w-10 h-10 text-white/90 drop-shadow-md" />
                    </div>

                    <div className="space-y-1 text-center">
                      <h4 className="font-serif text-base font-bold text-[#5C2E0C]">
                        {wrap.name}
                      </h4>
                      <p className="text-xs text-[#5C2E0C]/75 leading-relaxed min-h-[36px]">
                        {wrap.description}
                      </p>
                      <p className="font-mono text-sm font-black text-[#C9971C] pt-1">
                        +₹{wrap.price} addon
                      </p>
                    </div>

                    <div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBuildBoxWithWrap(wrap);
                        }}
                        className={`w-full font-sans font-bold py-2 px-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? 'bg-gold-gradient text-white shadow-xs'
                            : 'bg-amber-100/40 text-[#5C2E0C] hover:bg-amber-100 border border-[#C9971C]/20'
                        }`}
                      >
                        Build Box
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 10. Contact Section */}
        </div> {/* End of Right Column */}

      </div> {/* End of Split Layout Container */}



      {/* 11. Persistent Sticky Bottom Mini-Cart Bar */}
      {!isMiniCartDismissed && cartTotalItemsCount > 0 && (
        <div
          onClick={() => setIsCartOpen(true)}
          className={`fixed bottom-0 left-0 right-0 z-40 bg-gradient-to-r from-[#5C2E0C] via-[#8C4A17] to-[#5C2E0C] text-[#FDF6E9] py-3.5 px-5 shadow-2xl border-t border-[#C9971C]/40 flex items-center justify-between cursor-pointer active:brightness-110 transition-all ${
            cartPulse ? 'scale-102 ring-4 ring-[#C9971C]/30' : ''
          }`}
          style={{
            boxShadow: '0 -10px 25px -5px rgba(92, 46, 12, 0.3)'
          }}
          id="sticky-bottom-mini-cart"
        >
          <div className="flex items-center gap-3">
            <div className="relative bg-[#C9971C] text-white p-2.5 rounded-xl">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1.5 -right-1.5 bg-white text-[#5C2E0C] text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-[#5C2E0C] shadow-sm animate-pulse">
                {cartTotalItemsCount}
              </span>
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-amber-300">Your Fresh Order</p>
              <p className="text-sm font-serif font-black">
                {cartTotalItemsCount} {cartTotalItemsCount === 1 ? 'Item' : 'Items'} Added
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-base font-black text-[#C9971C]">
              ₹{cartTotalAmount.toFixed(0)}
            </span>
            <div className="bg-[#C9971C]/20 p-1.5 rounded-lg flex items-center justify-center">
              <ArrowRight className="w-5 h-5 text-[#C9971C]" />
            </div>
            {/* Cancel / Dismiss Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsMiniCartDismissed(true);
              }}
              className="ml-1 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-amber-200/90 hover:text-white transition-colors flex items-center justify-center focus:outline-none ring-1 ring-white/10"
              title="Dismiss cart bar"
              aria-label="Dismiss cart bar"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 12. Modals Drawer Overlays */}
      <CustomBoxBuilder
        isOpen={isBoxBuilderOpen}
        onClose={() => setIsBoxBuilderOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CakeSelectorModal
        product={selectedCake}
        onClose={() => setSelectedCake(null)}
        onAddToCart={handleAddToCart}
        initialSize={selectedCakeSize}
        initialQuantity={selectedCakeQuantity}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
      />

      {/* 13. Footer Section */}
      <footer className="bg-[#1E0F04] text-[#FDF6E9]/90 py-12 px-4 sm:px-6 border-t-2 border-[#C9971C]/30 scroll-mt-20">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center space-y-6">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-5 h-5 text-[#C9971C]" />
            <h3 className="font-serif text-2xl font-black text-[#C9971C]">
              Apoorva Sweets
            </h3>
            <Sparkles className="w-5 h-5 text-[#C9971C]" />
          </div>
          <p className="text-xs max-w-md text-[#FDF6E9]/70 italic leading-relaxed">
            "We maintain the highest standard of hygiene, traditional wood-fire milk reduction, and pure cardamom grinding to ensure every bite is auspicious."
          </p>

          <div className="h-[1px] w-full max-w-sm bg-gradient-to-r from-transparent via-[#C9971C]/50 to-transparent my-2" />

          {/* Social media and WhatsApp link */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-amber-300">
            <span className="hover:underline cursor-pointer">Instagram</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer">Facebook</span>
            <span>•</span>
            <a 
              href="https://wa.me/917200379569?text=Hello%20Apoorva%20Sweets!%20I%20have%20an%20inquiry." 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:underline cursor-pointer flex items-center gap-1.5 text-emerald-400 font-bold"
            >
              WhatsApp Support: +91 72003 79569
            </a>
          </div>

          <p className="text-[10px] text-[#FDF6E9]/40 tracking-wider">
            © 2026 Apoorva Sweets Private Limited. All Rights Reserved. Crafted with love.
          </p>
        </div>
      </footer>
    </div>
  );
}
