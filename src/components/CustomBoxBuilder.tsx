import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Sparkles, X, Plus, Minus, ArrowRight, ArrowLeft, Check, AlertCircle, Sparkle } from 'lucide-react';
import { Product, GiftWrapOption, CartItem, ProductCategory } from '../types';
import { PRODUCTS, GIFT_WRAPS } from '../data';

interface CustomBoxBuilderProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export default function CustomBoxBuilder({ isOpen, onClose, onAddToCart }: CustomBoxBuilderProps) {
  const [step, setStep] = useState(1);
  const [boxSize, setBoxSize] = useState<number>(1000); // 500g, 1000g, 2000g
  const [selectedItems, setSelectedItems] = useState<{ product: Product; quantityGrams: number }[]>([]);
  const [selectedWrap, setSelectedWrap] = useState<GiftWrapOption>(GIFT_WRAPS[0]);
  const [giftMessage, setGiftMessage] = useState<string>('');

  // Sweets and savouries are eligible for the custom box
  const buildableProducts = PRODUCTS.filter(
    (p) => p.category === ProductCategory.SWEETS || p.category === ProductCategory.SAVOURIES
  );

  // Calculate current total weight of selected items
  const currentTotalWeight = selectedItems.reduce((sum, item) => sum + item.quantityGrams, 0);

  // Calculate running cost
  const calculateItemsCost = () => {
    return selectedItems.reduce((sum, item) => {
      const baseWeight = item.product.weightGrams || 250;
      const cost = (item.quantityGrams / baseWeight) * item.product.price;
      return sum + cost;
    }, 0);
  };

  const totalCost = calculateItemsCost() + selectedWrap.price;

  const handleBoxSizeSelect = (size: number) => {
    setBoxSize(size);
    // If shrinking box size, clear items or scale down to prevent overflow
    setSelectedItems([]);
  };

  const handleAddItem = (product: Product, gramsToAdd: number) => {
    if (currentTotalWeight + gramsToAdd > boxSize) {
      return;
    }

    setSelectedItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantityGrams: item.quantityGrams + gramsToAdd }
            : item
        );
      } else {
        return [...prev, { product, quantityGrams: gramsToAdd }];
      }
    });
  };

  const handleRemoveItem = (productId: string, gramsToRemove: number) => {
    setSelectedItems((prev) => {
      const existing = prev.find((item) => item.product.id === productId);
      if (!existing) return prev;
      if (existing.quantityGrams <= gramsToRemove) {
        return prev.filter((item) => item.product.id !== productId);
      }
      return prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantityGrams: item.quantityGrams - gramsToRemove }
          : item
      );
    });
  };

  const getItemQuantity = (productId: string) => {
    const found = selectedItems.find((item) => item.product.id === productId);
    return found ? found.quantityGrams : 0;
  };

  const handleAddToCartAndReset = () => {
    const newCartItem: CartItem = {
      id: `custom-box-${Date.now()}`,
      isCustomBox: true,
      customBoxDetails: {
        sizeGrams: boxSize,
        items: [...selectedItems],
        giftWrap: selectedWrap,
        message: giftMessage.trim() || undefined,
      },
      quantity: 1,
      pricePerUnit: totalCost,
    };

    onAddToCart(newCartItem);
    // Reset state
    setStep(1);
    setBoxSize(1000);
    setSelectedItems([]);
    setSelectedWrap(GIFT_WRAPS[0]);
    setGiftMessage('');
    onClose();
  };

  // Grid compartments calculations for visual representation
  const totalCompartments = boxSize === 500 ? 4 : boxSize === 1000 ? 9 : 16;
  const filledCompartments: (Product | null)[] = Array(totalCompartments).fill(null);

  // Flatten selected items into 100g shares
  const flatShares: Product[] = [];
  selectedItems.forEach((item) => {
    const sharesCount = Math.floor(item.quantityGrams / 100);
    for (let i = 0; i < sharesCount; i++) {
      flatShares.push(item.product);
    }
  });

  // Distribute flat shares into compartments
  for (let i = 0; i < totalCompartments; i++) {
    if (i < flatShares.length) {
      filledCompartments[i] = flatShares[i];
    }
  }

  // Determine ribbon & gift wrapping styling
  const ribbonStyle = {
    'classic-gold': { vertical: 'w-6 bg-red-800', horizontal: 'h-6 bg-red-800', isJute: false },
    'festive-red': { vertical: 'w-6 bg-amber-400', horizontal: 'h-6 bg-amber-400', isJute: false },
    'minimal-cream': { vertical: 'w-1 bg-amber-800/40', horizontal: 'h-1 bg-amber-800/40', isJute: true },
  }[selectedWrap.id] || { vertical: 'w-5 bg-[#C9971C]', horizontal: 'h-5 bg-[#C9971C]', isJute: false };

  const getCenterOrnament = () => {
    switch (selectedWrap.id) {
      case 'classic-gold':
        return (
          <div className="absolute w-12 h-12 rounded-full bg-red-800 border-2 border-amber-400 flex flex-col items-center justify-center shadow-lg transform -rotate-12 ring-4 ring-red-800/30">
            <span className="font-serif text-[8px] text-amber-300 font-extrabold tracking-widest leading-none">ROYAL</span>
            <span className="font-serif text-[7px] text-amber-200 tracking-wider">SEAL</span>
          </div>
        );
      case 'festive-red':
        return (
          <div className="absolute w-12 h-12 rounded-full bg-amber-400 border border-amber-300 flex items-center justify-center shadow-lg transform rotate-45 ring-4 ring-amber-400/20">
            <Sparkles className="w-5 h-5 text-red-800 -rotate-45" />
          </div>
        );
      case 'minimal-cream':
        return (
          <div className="absolute px-2.5 py-1.5 rounded-lg bg-amber-500 text-[#FDF6E9] font-serif text-[9px] font-bold shadow-md transform -rotate-6 border border-amber-600 flex items-center gap-1">
            <Sparkle className="w-2.5 h-2.5 text-white" />
            Handmade
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="w-full max-w-5xl bg-[#FDF6E9] rounded-3xl border border-[#C9971C]/30 shadow-2xl overflow-hidden flex flex-col md:flex-row h-[90vh] md:h-[80vh] max-h-[750px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Interactive Flow Pane (~58% width on desktop) */}
            <div className="w-full md:w-[58%] flex flex-col h-full bg-[#FDF6E9]">
              
              {/* Header */}
              <div className="bg-gradient-to-r from-[#5C2E0C] to-[#8C4A17] text-[#FDF6E9] p-5 flex items-center justify-between border-b border-[#C9971C]/20 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-amber-500/15 rounded-xl border border-amber-400/30">
                    <Gift className="w-5 h-5 text-amber-300 animate-pulse" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-bold tracking-tight text-[#FDF6E9]">Custom Box Builder</h2>
                    <p className="text-[10px] text-amber-200 tracking-wide">Hand-pick and customize your auspicious gift</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                  id="close-box-builder-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress Bar & Indicators */}
              <div className="bg-amber-50/70 border-b border-[#C9971C]/10 py-3.5 px-6 shrink-0">
                <div className="flex items-center justify-between text-xs font-semibold text-[#5C2E0C] mb-2">
                  <span className="bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200/50">Step {step} of 5</span>
                  <span className="font-serif tracking-tight font-bold text-amber-900">
                    {step === 1 && 'Select Box Size'}
                    {step === 2 && 'Fill with Traditional Delights'}
                    {step === 3 && 'Choose Gift Wrapping'}
                    {step === 4 && 'Add Warm Greetings'}
                    {step === 5 && 'Verify Assortment'}
                  </span>
                </div>
                <div className="w-full bg-amber-200/25 h-2 rounded-full overflow-hidden flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div
                      key={s}
                      className={`flex-1 h-full transition-all duration-300 ${
                        s <= step ? 'bg-gold-gradient shadow-xs' : 'bg-amber-900/10'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Scrollable Step Forms Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-none">
                
                <AnimatePresence mode="wait">
                  {/* STEP 1: Choose Box Size */}
                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="text-center py-2">
                        <p className="text-xs sm:text-sm text-[#5C2E0C]/80 font-medium max-w-md mx-auto leading-relaxed">
                          We pack each assortment in dynamic royal partitions. Please choose a physical size for your customized gift hamper box.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 max-w-md mx-auto">
                        {[
                          { grams: 500, label: 'Traditional Box (500g)', desc: 'Ideal for cozy families, containing approx. 20 pieces', costLabel: 'Small Gestures & Thanks' },
                          { grams: 1000, label: 'Festive Platter (1kg)', desc: 'Our standard size, perfect for festivals, containing approx. 40 pieces', costLabel: 'Auspicious Celebrations' },
                          { grams: 2000, label: 'Royal Imperial Box (2kg)', desc: 'Substantial multi-tier layout, fits corporate gifting & royal occasions', costLabel: 'Grand Imperial Banquets' },
                        ].map((option) => (
                          <button
                            key={option.grams}
                            onClick={() => handleBoxSizeSelect(option.grams)}
                            className={`p-4 rounded-2xl border-2 text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                              boxSize === option.grams
                                ? 'bg-amber-500/5 border-[#C9971C] shadow-lg ring-1 ring-[#C9971C]'
                                : 'bg-white border-[#C9971C]/15 hover:border-[#C9971C]/35 hover:shadow-md'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-serif text-sm sm:text-base font-black text-[#5C2E0C] group-hover:text-amber-900 transition-colors">
                                {option.label}
                              </span>
                              {boxSize === option.grams ? (
                                <div className="bg-[#C9971C] text-[#FDF6E9] rounded-full p-1 shadow-sm">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </div>
                              ) : (
                                <div className="w-5 h-5 rounded-full border border-[#C9971C]/30 bg-[#FDF6E9]" />
                              )}
                            </div>
                            <p className="text-[11px] text-[#5C2E0C]/70 mt-1.5 leading-relaxed">{option.desc}</p>
                            <div className="flex items-center gap-1.5 mt-2.5">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9971C]" />
                              <span className="text-[9px] font-black text-[#C9971C] uppercase tracking-wider">
                                {option.costLabel}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Fill Box with Delights */}
                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {/* Box capacity progress */}
                      <div className="bg-amber-50/80 w-full p-4 rounded-2xl border border-amber-200/50 shadow-xs space-y-2.5">
                        <div className="flex justify-between items-center text-xs font-bold text-[#5C2E0C]">
                          <span className="flex items-center gap-1 text-amber-900">
                            <Sparkles className="w-3.5 h-3.5 text-[#C9971C]" /> Assortment Balance
                          </span>
                          <span className="font-mono text-sm font-black text-[#C9971C]">
                            {currentTotalWeight}g / {boxSize}g
                          </span>
                        </div>
                        <div className="w-full bg-amber-900/10 h-3 rounded-full overflow-hidden p-0.5 border border-[#C9971C]/15">
                          <div
                            className="bg-gold-gradient h-full rounded-full transition-all duration-300"
                            style={{ width: `${(currentTotalWeight / boxSize) * 100}%` }}
                          />
                        </div>

                        {currentTotalWeight === boxSize ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-100">
                            <Check className="w-4 h-4 stroke-[3]" />
                            <p className="text-[11px] font-black">Perfect! Your custom box is fully and safely loaded!</p>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-amber-800 bg-amber-50 px-2.5 py-1.5 rounded-xl border border-amber-200/30">
                            <AlertCircle className="w-4 h-4 text-amber-600" />
                            <p className="text-[11px] font-medium leading-normal">
                              Please add <span className="font-black text-[#C9971C]">{boxSize - currentTotalWeight}g</span> of sweets or savouries to fill the gold segments.
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Mini-grid representation for Mobile clients */}
                      <div className="block md:hidden space-y-2">
                        <p className="text-[10px] uppercase font-bold text-[#5C2E0C]/70 text-center tracking-widest">Live Compartment View</p>
                        <div className="grid grid-cols-4 gap-1.5 p-2 bg-[#5C2E0C]/5 rounded-xl border border-[#C9971C]/15 max-w-sm mx-auto">
                          {filledCompartments.map((product, idx) => (
                            <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-[#C9971C]/20 bg-amber-50/40 shadow-inner flex items-center justify-center">
                              {product ? (
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <span className="text-[#C9971C]/30 text-xs font-serif font-black">•</span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Buildable product listings */}
                      <div className="space-y-3">
                        <h4 className="font-serif text-sm font-black text-[#5C2E0C] border-b border-[#C9971C]/15 pb-2">
                          Available Sweets & Crisp Savouries
                        </h4>
                        <div className="grid grid-cols-1 gap-2.5 max-h-[280px] overflow-y-auto pr-1">
                          {buildableProducts.map((product) => {
                            const quantity = getItemQuantity(product.id);
                            const baseWeight = product.weightGrams || 250;
                            const increment = 100; // Increment addition by 100g
                            const isFull = currentTotalWeight >= boxSize;

                            return (
                              <div
                                key={product.id}
                                className="flex items-center gap-2 bg-white p-2 rounded-xl border border-[#C9971C]/10 hover:border-[#C9971C]/25 transition-all shadow-xs"
                              >
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-10 h-10 object-cover rounded-lg border border-[#C9971C]/15 shadow-sm shrink-0"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1">
                                    <h5 className="font-serif text-[11px] font-bold text-[#5C2E0C] truncate">
                                      {product.name}
                                    </h5>
                                    {product.badge && (
                                      <span className="text-[7.5px] font-extrabold bg-[#C9971C]/10 text-[#C9971C] px-1 py-0.5 rounded-sm">
                                        {product.badge}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[9px] text-[#C9971C] font-semibold mt-0.5">
                                    ₹{product.price} <span className="text-[#5C2E0C]/50 font-medium">per {baseWeight}g</span>
                                  </p>
                                </div>

                                {/* Tactile Weight selector controls */}
                                <div className="flex items-center gap-1.5 border border-[#C9971C]/20 rounded-lg p-0.5 bg-amber-50/20 h-7">
                                  <button
                                    onClick={() => handleRemoveItem(product.id, increment)}
                                    disabled={quantity <= 0}
                                    className="p-0.5 rounded-md bg-white hover:bg-amber-100 text-[#5C2E0C] disabled:opacity-40 transition-colors shadow-xs"
                                  >
                                    <Minus className="w-2.5 h-2.5" />
                                  </button>
                                  <span className="text-[10px] font-mono font-black text-[#5C2E0C] min-w-[40px] text-center">
                                    {quantity}g
                                  </span>
                                  <button
                                    onClick={() => handleAddItem(product, increment)}
                                    disabled={isFull || currentTotalWeight + increment > boxSize}
                                    className="p-0.5 rounded-md bg-[#DCA733] hover:bg-[#C9971C] text-[#5C2E0C] disabled:opacity-40 transition-all shadow-xs"
                                  >
                                    <Plus className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Choose Gift Wrap Style */}
                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="text-center py-2">
                        <p className="text-xs sm:text-sm text-[#5C2E0C]/80 font-medium max-w-md mx-auto">
                          Our master artisans package each box. Select from our signature royal materials and silk ribbon selections.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 max-w-md mx-auto">
                        {GIFT_WRAPS.map((wrap) => {
                          const isSelected = selectedWrap.id === wrap.id;

                          return (
                            <button
                              key={wrap.id}
                              onClick={() => setSelectedWrap(wrap)}
                              className={`p-4 rounded-2xl border-2 text-left flex gap-4 transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                                isSelected
                                  ? 'bg-[#5C2E0C]/5 border-[#C9971C] shadow-lg ring-1 ring-[#C9971C]'
                                  : 'bg-white border-[#C9971C]/15 hover:border-[#C9971C]/35 hover:shadow-md'
                              }`}
                            >
                              {/* Colored tactile preview swatch */}
                              <div className={`w-12 h-12 rounded-xl shrink-0 shadow-md border-2 border-white overflow-hidden relative ${wrap.colorClass}`}>
                                <div className="absolute inset-0 opacity-15 bg-radial-gradient from-white to-black/40" />
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="font-serif text-sm sm:text-base font-black text-[#5C2E0C] group-hover:text-amber-900">
                                    {wrap.name}
                                  </span>
                                  <span className="text-xs font-black text-[#C9971C] bg-amber-100 px-2 py-0.5 rounded-md">
                                    +₹{wrap.price}
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#5C2E0C]/70 mt-1 leading-relaxed">{wrap.description}</p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 4: Add Greetings */}
                  {step === 4 && (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="text-center py-2">
                        <p className="text-xs sm:text-sm text-[#5C2E0C]/80 font-medium max-w-md mx-auto">
                          Gifting this directly? We will print your greeting in hand-written cursive font on a beautiful deckle-edged gold leaf card!
                        </p>
                      </div>

                      <div className="space-y-2 max-w-md mx-auto">
                        <label className="block text-[10px] font-black text-[#5C2E0C] uppercase tracking-widest">
                          Greeting Card Message (Optional)
                        </label>
                        <textarea
                          value={giftMessage}
                          onChange={(e) => setGiftMessage(e.target.value)}
                          placeholder="Example: 'Wishing you a sweet and auspicious festive season! May your home be filled with prosperity, love, and sweet moments. Happy celebrations!'"
                          className="w-full h-36 p-3.5 bg-white border border-[#C9971C]/25 rounded-2xl focus:ring-2 focus:ring-[#C9971C]/40 focus:outline-none text-xs sm:text-sm text-[#5C2E0C] placeholder-[#5C2E0C]/35 resize-none font-serif leading-relaxed"
                          maxLength={180}
                        />
                        <div className="flex justify-between items-center text-[10px] text-[#5C2E0C]/60 font-semibold px-1">
                          <span className="flex items-center gap-1">
                            <Sparkle className="w-3 h-3 text-[#C9971C]" /> Traditional Gold Ink Printing
                          </span>
                          <span className={giftMessage.length >= 170 ? 'text-red-500 font-bold' : ''}>
                            {giftMessage.length}/180 characters
                          </span>
                        </div>
                      </div>

                      <div className="bg-amber-100/30 p-4 rounded-2xl border border-dashed border-[#C9971C]/25 flex items-start gap-3 max-w-md mx-auto">
                        <Sparkles className="w-5 h-5 text-[#C9971C] shrink-0 mt-0.5 animate-pulse" />
                        <p className="text-[11px] text-[#5C2E0C]/85 italic leading-relaxed">
                          "Each dynamic container uses specialized oxygen barriers and gold-foiled partitions to keep the authentic texture and aroma of fresh sweets secure."
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 5: Verify Assortment & Summary */}
                  {step === 5 && (
                    <motion.div
                      key="step-5"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="text-center py-2">
                        <p className="text-xs sm:text-sm text-[#5C2E0C]/80 font-medium max-w-md mx-auto">
                          Almost done! Please review your custom physical configuration. We weight-calibrate each box before delivery.
                        </p>
                      </div>

                      <div className="bg-white p-5 rounded-2xl border border-[#C9971C]/20 shadow-sm space-y-4 max-w-md mx-auto">
                        <div className="flex items-center justify-between border-b border-[#C9971C]/10 pb-3">
                          <div>
                            <span className="font-serif text-sm font-black text-[#5C2E0C] block">
                              Assorted Hamper Box
                            </span>
                            <span className="text-[10px] text-[#5C2E0C]/60 font-semibold uppercase tracking-wider mt-0.5 block">
                              Capacity Filled: {currentTotalWeight}g / {boxSize}g
                            </span>
                          </div>
                          <span className="text-[10px] font-black bg-[#C9971C]/10 text-[#C9971C] px-2.5 py-1 rounded-full uppercase">
                            Calibrated
                          </span>
                        </div>

                        {/* Items detailed layout */}
                        <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1 scrollbar-none">
                          {selectedItems.length === 0 ? (
                            <p className="text-xs text-red-500 font-bold italic py-2 text-center">
                              Your box is empty. Go back to Step 2 to add some sweets!
                            </p>
                          ) : (
                            selectedItems.map((item) => {
                              const baseWeight = item.product.weightGrams || 250;
                              const itemPrice = (item.quantityGrams / baseWeight) * item.product.price;
                              return (
                                <div key={item.product.id} className="flex justify-between items-center text-xs text-[#5C2E0C] py-0.5">
                                  <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9971C]" />
                                    <span className="font-medium text-[#5C2E0C]/90">
                                      {item.product.name}
                                    </span>
                                    <span className="text-[10px] text-amber-800 font-black">
                                      ({item.quantityGrams}g)
                                    </span>
                                  </div>
                                  <span className="font-mono font-bold">₹{itemPrice.toFixed(0)}</span>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Wrap & Msg Detail lines */}
                        <div className="border-t border-[#C9971C]/15 pt-3.5 space-y-2.5">
                          <div className="flex justify-between items-center text-xs text-[#5C2E0C]">
                            <span className="font-serif font-bold text-[#C9971C] flex items-center gap-1.5">
                              <Gift className="w-4 h-4" /> Wrapping: {selectedWrap.name}
                            </span>
                            <span className="font-mono font-bold">₹{selectedWrap.price}</span>
                          </div>

                          {giftMessage.trim() && (
                            <div className="bg-amber-100/15 p-3 rounded-xl border border-[#C9971C]/10 text-[11px] text-[#5C2E0C]/95">
                              <span className="font-black block text-[9px] uppercase text-[#C9971C] tracking-widest mb-1">
                                Printed Message
                              </span>
                              <p className="italic font-serif leading-relaxed">"{giftMessage}"</p>
                            </div>
                          )}
                        </div>

                        {/* Double border invoice line */}
                        <div className="border-t-2 border-double border-[#C9971C]/25 pt-4 flex justify-between items-center text-[#5C2E0C]">
                          <span className="font-serif font-black text-sm">Total Hamper Price</span>
                          <span className="text-lg text-[#C9971C] font-mono font-black">
                            ₹{totalCost.toFixed(0)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>

              {/* Static footer buttons bar */}
              <div className="bg-[#FDF6E9] border-t border-[#C9971C]/15 p-4 flex items-center justify-between gap-3 shrink-0">
                {step > 1 ? (
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    className="flex items-center gap-1.5 font-bold text-xs text-[#5C2E0C] bg-amber-100/40 border border-[#C9971C]/15 px-4.5 py-3 rounded-xl hover:bg-amber-100/80 active:scale-95 transition-all min-h-[44px] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 5 ? (
                  <button
                    onClick={() => setStep((s) => s + 1)}
                    disabled={step === 2 && currentTotalWeight === 0}
                    className="ml-auto flex items-center gap-1.5 font-bold text-xs text-white bg-gold-gradient px-6 py-3 rounded-xl shadow-md disabled:opacity-50 active:scale-95 hover:brightness-105 transition-all min-h-[44px] cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleAddToCartAndReset}
                    disabled={selectedItems.length === 0}
                    className="ml-auto flex items-center gap-2 font-bold text-sm text-[#FDF6E9] bg-[#5C2E0C] hover:bg-[#8C4A17] px-6 py-3 rounded-xl shadow-md active:scale-95 transition-all min-h-[44px] cursor-pointer"
                  >
                    <Check className="w-4 h-4 stroke-[3]" />
                    Add Box to Order
                  </button>
                )}
              </div>

            </div>

            {/* Right Visualizer Pane (~42% width, hidden on mobile) */}
            <div className="hidden md:flex md:w-[42%] bg-[#1E0F04] p-8 flex-col justify-between items-center relative overflow-hidden border-l border-[#C9971C]/20 select-none">
              
              {/* Traditional watermarked pattern background */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-96 h-96 text-[#C9971C] animate-spin" style={{ animationDuration: '180s' }}>
                  <path fill="currentColor" d="M50 0 A50 50 0 1 0 100 50 A50 50 0 1 0 50 0 Z" />
                </svg>
              </div>

              {/* Title Header */}
              <div className="text-center z-10 w-full">
                <span className="text-[10px] uppercase font-bold text-[#C9971C] tracking-widest">
                  Apoorva Heritage Crafts
                </span>
                <h3 className="font-serif text-base font-black text-[#FDF6E9] mt-0.5">
                  Dynamic Physical View
                </h3>
                <div className="h-[1px] w-1/4 bg-gradient-to-r from-transparent via-[#C9971C]/40 to-transparent mx-auto mt-2" />
              </div>

              {/* Visual Sweet Box */}
              <div className="relative w-76 h-76 flex items-center justify-center z-10 my-auto">
                <AnimatePresence mode="wait">
                  {step <= 2 ? (
                    /* Open Box Compartments View */
                    <motion.div
                      key="box-open"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.35 }}
                      className="relative w-72 h-72 rounded-2xl p-4 bg-[#2E1809] border-4 border-double border-[#C9971C] shadow-2xl flex flex-col justify-between"
                      style={{ boxShadow: 'inset 0 0 15px rgba(0,0,0,0.6)' }}
                    >
                      {/* Grid overlay based on size */}
                      <div className={`grid h-full w-full gap-2.5 ${
                        boxSize === 500 ? 'grid-cols-2' : boxSize === 1000 ? 'grid-cols-3' : 'grid-cols-4'
                      }`}>
                        {filledCompartments.map((product, idx) => (
                          <div
                            key={idx}
                            className={`relative rounded-xl overflow-hidden shadow-inner border transition-all duration-300 flex items-center justify-center ${
                              product
                                ? 'border-[#C9971C]/40 bg-[#3D1E08] hover:scale-105'
                                : 'border-dashed border-[#C9971C]/20 bg-[#241104]/50'
                            }`}
                          >
                            {product ? (
                              <motion.div
                                initial={{ scale: 0, rotate: -15 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                className="w-full h-full relative"
                              >
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                                {/* Soft ghee glossy glare overlay */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
                                
                                {/* Micro Label */}
                                <div className="absolute bottom-1 left-1 right-1 bg-[#1E0F04]/85 text-[#FDF6E9] text-[8px] font-black py-0.5 px-1 rounded-sm text-center truncate tracking-tight shadow-xs">
                                  {product.name}
                                </div>
                              </motion.div>
                            ) : (
                              <Sparkle className="w-3.5 h-3.5 text-[#C9971C]/15" />
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : step === 3 ? (
                    /* Closed Wrapped Gift Box View */
                    <motion.div
                      key="box-wrapped"
                      initial={{ opacity: 0, scale: 0.9, rotate: 10 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.9, rotate: -10 }}
                      transition={{ type: 'spring', duration: 0.45 }}
                      className={`relative w-72 h-72 rounded-2xl shadow-2xl border-4 border-double border-[#C9971C] overflow-hidden ${selectedWrap.colorClass}`}
                    >
                      {/* Premium wrapping subtle lighting glare */}
                      <div className="absolute inset-0 bg-radial-gradient from-white/15 to-transparent mix-blend-overlay" />

                      {/* Satin ribbon vertical */}
                      {!ribbonStyle.isJute ? (
                        <>
                          <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 shadow-lg ${ribbonStyle.vertical} z-10`} />
                          <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 shadow-lg ${ribbonStyle.horizontal} z-10`} />
                        </>
                      ) : (
                        <>
                          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-amber-900/40 z-10" />
                          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-amber-900/40 z-10" />
                        </>
                      )}

                      {/* Center ornament bow or seal */}
                      <div className="absolute inset-0 flex items-center justify-center z-20">
                        {getCenterOrnament()}
                      </div>
                    </motion.div>
                  ) : (
                    /* Step 4 & 5: Greeting Card Layered On Wrapped Box */
                    <motion.div
                      key="box-with-card"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.35 }}
                      className="relative w-72 h-72 flex items-center justify-center"
                    >
                      {/* Wrapped box blurred background */}
                      <div className={`absolute w-64 h-64 rounded-2xl border-2 border-gold/40 shadow-xl overflow-hidden opacity-50 blur-xs ${selectedWrap.colorClass}`}>
                        {!ribbonStyle.isJute ? (
                          <>
                            <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 ${ribbonStyle.vertical}`} />
                            <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 ${ribbonStyle.horizontal}`} />
                          </>
                        ) : (
                          <>
                            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] bg-amber-800/20" />
                            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[3px] bg-amber-800/20" />
                          </>
                        )}
                      </div>

                      {/* Elegant Deckle-Edged Ivory Greeting Card */}
                      <motion.div
                        initial={{ y: 30, opacity: 0, rotate: -5 }}
                        animate={{ y: 0, opacity: 1, rotate: 2 }}
                        transition={{ type: 'spring', duration: 0.5, delay: 0.1 }}
                        className="relative w-64 p-5 bg-[#FCFBF8] rounded-xl border border-[#C9971C]/40 shadow-2xl z-20"
                        style={{
                          backgroundImage: 'radial-gradient(#C9971C/5 1px, transparent 1px)',
                          backgroundSize: '16px 16px'
                        }}
                      >
                        {/* Gold card design borders */}
                        <div className="absolute inset-1.5 border border-[#C9971C]/20 rounded-lg pointer-events-none" />
                        <div className="absolute inset-2 border border-dashed border-[#C9971C]/15 rounded-lg pointer-events-none" />

                        <div className="text-center space-y-2.5 relative">
                          <span className="font-serif text-[10px] text-[#C9971C] font-black uppercase tracking-widest block">
                            Greetings from Apoorva
                          </span>
                          
                          <div className="max-h-[110px] overflow-y-auto pr-0.5 scrollbar-none py-1">
                            {giftMessage.trim() ? (
                              <p className="font-serif italic text-xs text-[#5C2E0C] leading-relaxed select-text whitespace-pre-wrap">
                                "{giftMessage}"
                              </p>
                            ) : (
                              <p className="font-serif italic text-xs text-amber-900/35 leading-relaxed">
                                "Your warm, printed gold lettering greetings will be previewed right here..."
                              </p>
                            )}
                          </div>

                          <div className="h-[1px] w-1/3 bg-[#C9971C]/25 mx-auto mt-2" />
                          <div className="flex justify-center">
                            <Sparkle className="w-3.5 h-3.5 text-[#C9971C]/60" />
                          </div>
                        </div>

                        {/* Completed wax seal tag overlay in step 5 */}
                        {step === 5 && (
                          <motion.div
                            initial={{ scale: 0, rotate: -45 }}
                            animate={{ scale: 1, rotate: -15 }}
                            transition={{ type: 'spring', delay: 0.35 }}
                            className="absolute -right-3 -bottom-3 bg-red-700 text-white rounded-full p-2.5 shadow-lg border border-red-500 flex items-center justify-center z-30"
                          >
                            <Check className="w-5 h-5 stroke-[3.5] text-amber-200" />
                          </motion.div>
                        )}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dynamic Live Weight scale readout */}
              <div className="w-full text-center z-10">
                <div className="inline-block bg-[#241104]/90 px-4 py-2 rounded-xl border border-[#C9971C]/30 shadow-md">
                  <span className="text-[9px] uppercase font-bold text-amber-300 block tracking-widest leading-none mb-1">
                    Calibrated Weight
                  </span>
                  <span className="font-mono text-sm font-black text-amber-100">
                    {currentTotalWeight}g <span className="text-amber-300/40">/</span> {boxSize}g
                  </span>
                </div>
              </div>

            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
