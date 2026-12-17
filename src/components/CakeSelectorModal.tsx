import React, { useState, useEffect } from 'react';
import { X, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { Product, CartItem } from '../types';

interface CakeSelectorModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
  initialSize?: string;
  initialQuantity?: number;
}

export default function CakeSelectorModal({ 
  product, 
  onClose, 
  onAddToCart,
  initialSize,
  initialQuantity = 1
}: CakeSelectorModalProps) {
  const [selectedFlavor, setSelectedFlavor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [customText, setCustomText] = useState<string>('');

  useEffect(() => {
    if (product) {
      if (product.flavors && product.flavors.length > 0) {
        setSelectedFlavor(product.flavors[0]);
      }
      if (initialSize && product.sizes?.includes(initialSize)) {
        setSelectedSize(initialSize);
      } else if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      setCustomText('');
    }
  }, [product, initialSize]);

  if (!product) return null;

  // Calculate customized price based on size
  // 0.5 kg is base, 1.0 kg is roughly 1.8x, 2.0 kg is roughly 3.4x
  const getMultiplier = (size: string) => {
    if (size.includes('1.0') || size.includes('1 kg')) return 1.8;
    if (size.includes('2.0') || size.includes('2 kg')) return 3.4;
    return 1.0;
  };

  const calculatedPrice = Math.round(product.price * getMultiplier(selectedSize));

  const handleAddCakeToCart = () => {
    const uniqueId = `cake-${product.id}-${selectedFlavor.replace(/\s+/g, '-')}-${selectedSize.replace(/\s+/g, '-')}-${Date.now()}`;
    const cartItem: CartItem = {
      id: uniqueId,
      product,
      isCustomBox: false,
      selectedCakeOptions: {
        flavor: selectedFlavor,
        size: selectedSize,
      },
      quantity: initialQuantity,
      pricePerUnit: calculatedPrice,
    };

    // Append custom writing in text on cake as custom label/msg if any
    if (customText.trim()) {
      cartItem.id += `-${customText.replace(/\s+/g, '-')}`;
      // Put message directly on cart item options
      cartItem.selectedCakeOptions = {
        flavor: selectedFlavor,
        size: `${selectedSize} (Text: "${customText}")`,
      };
    }

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="w-full max-w-md bg-[#FDF6E9] rounded-3xl border border-[#C9971C]/30 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#5C2E0C] to-[#8C4A17] text-[#FDF6E9] p-5 flex items-center justify-between border-b border-[#C9971C]/20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="font-serif text-base font-bold">Customize Cake</h2>
              <p className="text-xs text-amber-200">{product.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
            id="close-cake-selector-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5 overflow-y-auto max-h-[70vh]">
          {/* Main Cake info */}
          <div className="flex gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-20 object-cover rounded-xl border border-[#C9971C]/15"
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="inline-block text-[10px] font-bold bg-[#C9971C]/10 text-[#C9971C] px-2 py-0.5 rounded-full uppercase tracking-wider mb-1">
                {product.badge || 'Chef Special'}
              </span>
              <h3 className="font-serif text-base font-bold text-[#5C2E0C]">{product.name}</h3>
            </div>
          </div>

          {/* Selector 1: Flavor Options */}
          {product.flavors && product.flavors.length > 0 && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#5C2E0C] uppercase tracking-wider">
                Choose Cake Flavor
              </label>
              <div className="grid grid-cols-2 gap-2">
                {product.flavors.map((flavor) => {
                  const isSelected = selectedFlavor === flavor;
                  return (
                    <button
                      key={flavor}
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all min-h-[44px] flex items-center justify-center ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500 text-[#5C2E0C] font-bold shadow-xs'
                          : 'bg-white border-[#C9971C]/15 text-[#5C2E0C]/80 hover:border-[#C9971C]/35'
                      }`}
                    >
                      {flavor}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selector 2: Size options */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#5C2E0C] uppercase tracking-wider">
                Choose Cake Weight (Size)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = selectedSize === size;
                  const mult = getMultiplier(size);
                  const priceLabel = mult === 1.0 ? 'Base' : `+₹${Math.round(product.price * (mult - 1))}`;

                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`p-2 rounded-xl border text-xs text-center flex flex-col items-center justify-center transition-all min-h-[44px] ${
                        isSelected
                          ? 'bg-amber-500/10 border-amber-500 text-[#5C2E0C] font-bold shadow-xs'
                          : 'bg-white border-[#C9971C]/15 text-[#5C2E0C]/80 hover:border-[#C9971C]/35'
                      }`}
                    >
                      <span className="block font-bold">{size}</span>
                      <span className="text-[9px] text-[#C9971C] font-mono mt-0.5">{priceLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selector 3: Writing on the cake */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-[#5C2E0C] uppercase tracking-wider">
              Name on Cake (Optional)
            </label>
            <input
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="e.g. Happy Birthday Rohit!"
              className="w-full p-3 bg-white border border-[#C9971C]/30 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none text-sm text-[#5C2E0C] placeholder-[#5C2E0C]/40 font-sans"
              maxLength={24}
            />
            <div className="flex justify-between text-[10px] font-semibold text-[#C9971C]">
              <span>Eggless & Saffron Frosting writing style</span>
              <span>{customText.length}/24 letters</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="bg-[#FDF6E9] border-t border-[#C9971C]/10 p-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-[#5C2E0C]/60 font-semibold uppercase tracking-wider">
              Calculated Price
            </span>
            <span className="font-mono text-xl font-black text-amber-600">
              ₹{calculatedPrice}
            </span>
          </div>
          <button
            onClick={handleAddCakeToCart}
            className="flex items-center gap-2 font-sans font-bold text-sm text-white bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 rounded-xl shadow-md active:scale-95 hover:brightness-110 transition-all min-h-[44px]"
            id="confirm-cake-btn"
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}
