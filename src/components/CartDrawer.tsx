import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemoveItem: (id: string) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) {
  const subtotal = cart.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0);
  const packageFee = subtotal > 0 ? 20 : 0; // standard packaging
  const grandTotal = subtotal + packageFee;

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Generate WhatsApp Order Text
  const handleWhatsAppCheckout = () => {
    let message = `*Namaste Apoorva Sweets!* \nI would like to place a new festive order:\n\n`;

    cart.forEach((item, index) => {
      if (item.isCustomBox && item.customBoxDetails) {
        message += `*${index + 1}. Custom Gift Box (${item.customBoxDetails.sizeGrams}g)* x ${item.quantity}\n`;
        message += `   • Wrap Style: _${item.customBoxDetails.giftWrap.name}_\n`;
        if (item.customBoxDetails.items.length > 0) {
          message += `   • Items inside:\n`;
          item.customBoxDetails.items.forEach((boxItem) => {
            message += `     - ${boxItem.product.name} (${boxItem.quantityGrams}g)\n`;
          });
        }
        if (item.customBoxDetails.message) {
          message += `   • Gift Card: "${item.customBoxDetails.message}"\n`;
        }
      } else if (item.product) {
        message += `*${index + 1}. ${item.product.name}* x ${item.quantity}\n`;
        if (item.selectedCakeOptions) {
          message += `   • Flavor: _${item.selectedCakeOptions.flavor}_\n`;
          message += `   • Size: _${item.selectedCakeOptions.size}_\n`;
        } else if (item.selectedWeightGrams) {
          message += `   • Weight: _${item.selectedWeightGrams}g_\n`;
        }
      }
      message += `   • Subtotal: ₹${(item.pricePerUnit * item.quantity).toFixed(0)}\n\n`;
    });

    message += `----------------------------\n`;
    message += `*Subtotal:* ₹${subtotal.toFixed(0)}\n`;
    message += `*Packaging & Box Fee:* ₹${packageFee}\n`;
    message += `*Grand Total:* *₹${grandTotal.toFixed(0)}*\n\n`;
    message += `Please confirm availability and pickup details. Thank you!`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/917200379569?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center">
      <div 
        className="w-full max-w-md bg-[#FDF6E9] rounded-t-[32px] border-t border-[#C9971C]/30 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="bg-gradient-to-r from-[#5C2E0C] to-[#8C4A17] text-[#FDF6E9] p-5 flex items-center justify-between border-b border-[#C9971C]/20 shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif text-lg font-bold">Your Order Cart ({totalItemsCount})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white/10 rounded-full text-white/80 hover:text-white transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
            id="close-cart-drawer-btn"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-amber-100/60 rounded-full flex items-center justify-center mx-auto border border-[#C9971C]/10">
                <ShoppingBag className="w-8 h-8 text-[#C9971C]" />
              </div>
              <p className="text-sm font-medium text-[#5C2E0C]/60">
                Your sweets cart is empty. Start adding some treats or build a custom box!
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-3.5 rounded-2xl border border-[#C9971C]/15 shadow-xs flex items-start gap-3"
              >
                {/* Product Thumbnail */}
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#C9971C]/10 shrink-0">
                  <img
                    src={
                      item.isCustomBox
                        ? 'https://images.unsplash.com/photo-1605197586541-754e00c09fac?w=200&auto=format&fit=crop&q=80'
                        : item.product?.image
                    }
                    alt={item.isCustomBox ? 'Custom Gift Box' : item.product?.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-start gap-1">
                    <h3 className="font-serif text-xs font-bold text-[#5C2E0C] leading-tight truncate">
                      {item.isCustomBox ? `Custom Gift Box (${item.customBoxDetails?.sizeGrams}g)` : item.product?.name}
                    </h3>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-600 p-1 rounded-lg hover:bg-red-50"
                      aria-label="Remove item"
                      id={`delete-cart-item-${item.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Options specs descriptions */}
                  {item.isCustomBox && item.customBoxDetails && (
                    <div className="text-[10px] text-[#5C2E0C]/70 space-y-0.5">
                      <p className="font-semibold text-[#C9971C]">
                        Wrap: {item.customBoxDetails.giftWrap.name} (+₹{item.customBoxDetails.giftWrap.price})
                      </p>
                      {item.customBoxDetails.items.length > 0 && (
                        <p className="line-clamp-2">
                          Includes:{' '}
                          {item.customBoxDetails.items.map((bi) => `${bi.product.name} (${bi.quantityGrams}g)`).join(', ')}
                        </p>
                      )}
                      {item.customBoxDetails.message && (
                        <p className="italic bg-amber-50 p-1.5 rounded border border-[#C9971C]/10 mt-1">
                          Card: "{item.customBoxDetails.message}"
                        </p>
                      )}
                    </div>
                  )}

                  {!item.isCustomBox && item.selectedCakeOptions && (
                    <p className="text-[10px] text-[#C9971C] font-semibold">
                      Flavor: {item.selectedCakeOptions.flavor} | Weight: {item.selectedCakeOptions.size}
                    </p>
                  )}

                  {!item.isCustomBox && item.selectedWeightGrams && (
                    <p className="text-[10px] text-[#C9971C] font-semibold">
                      Portion Size: {item.selectedWeightGrams}g
                    </p>
                  )}

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between pt-1.5 border-t border-dashed border-[#C9971C]/10 mt-2">
                    <span className="font-mono text-xs font-black text-amber-600">
                      ₹{(item.pricePerUnit * item.quantity).toFixed(0)}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="p-1 rounded bg-amber-50 hover:bg-amber-100 disabled:opacity-40 text-[#5C2E0C] border border-[#C9971C]/20"
                        id={`minus-cart-item-${item.id}`}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold font-mono text-[#5C2E0C] w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded bg-amber-500 hover:bg-amber-600 text-white shadow-xs"
                        id={`plus-cart-item-${item.id}`}
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pricing Summary Footer */}
        {cart.length > 0 && (
          <div className="bg-[#F7EFE2] p-5 border-t border-[#C9971C]/20 shrink-0 space-y-4">
            <div className="space-y-1.5 text-xs text-[#5C2E0C]">
              <div className="flex justify-between font-medium">
                <span>Items Subtotal</span>
                <span className="font-mono">₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Traditional Box Packaging & Garnish Fee</span>
                <span className="font-mono">₹{packageFee}</span>
              </div>
              <div className="border-t border-[#C9971C]/10 my-2 pt-2 flex justify-between text-sm font-bold text-[#5C2E0C]">
                <span>Grand Total</span>
                <span className="text-base font-black text-amber-600 font-mono">₹{grandTotal.toFixed(0)}</span>
              </div>
            </div>

            {/* Checkout with WhatsApp */}
            <button
              onClick={handleWhatsAppCheckout}
              className="w-full bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-sans font-bold py-3.5 px-4 rounded-xl shadow-lg hover:brightness-115 active:scale-97 transition-all flex items-center justify-center gap-2 text-sm"
              id="whatsapp-checkout-btn"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              Place Order via WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
