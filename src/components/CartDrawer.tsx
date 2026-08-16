import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  ArrowRight, 
  Sparkles, 
  Tag, 
  ShieldCheck, 
  Truck,
  AlertCircle
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal,
    appliedPromoCode,
    applyPromoCode,
    removePromoCode,
    setActiveView,
    getAvailableStock,
    loginWithGoogle,
    user
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);

  if (!isCartOpen) return null;

  const subtotal = getCartSubtotal();
  const discount = getCartDiscount();
  const freeShippingThreshold = 200;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyPromoCode(promoInput);
    setPromoMessage({ text: res.message, isError: !res.success });
    if (res.success) setPromoInput('');
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setActiveView('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#E8E2D6] animate-in slide-in-from-right duration-300"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 border-b border-[#E8E2D6] flex items-center justify-between bg-[#FAF9F6]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-neutral-800" />
            <h2 className="text-base font-serif font-semibold text-neutral-900 tracking-wide">
              Shopping Bag ({cart.reduce((a, b) => a + b.quantity, 0)})
            </h2>
          </div>
          <button
            id="btn-close-cart"
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-neutral-200 text-neutral-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-[#FAF7F0] px-5 py-3 border-b border-[#E8E2D6] text-xs">
          <div className="flex items-center justify-between font-medium text-neutral-800 mb-1.5">
            <span className="flex items-center gap-1 text-[#664C2E]">
              <Truck className="w-3.5 h-3.5 text-[#B87333]" />
              {amountNeededForFreeShipping === 0 ? (
                <span className="font-semibold text-emerald-800">Complimentary White-Glove Shipping Unlocked!</span>
              ) : (
                <span>Add <strong>${amountNeededForFreeShipping.toFixed(2)}</strong> more for free express courier</span>
              )}
            </span>
            <span className="text-neutral-500">{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#B87333] transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Item Rows */}
        <div className="flex-1 overflow-y-auto p-5 divide-y divide-[#F0EAE1]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#FAF7F0] border border-[#E0D7C6] flex items-center justify-center text-neutral-400">
                <ShoppingBag className="w-8 h-8 text-[#B87333]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-serif font-medium text-neutral-900">Your bag is currently empty</h3>
                <p className="text-xs text-neutral-500 max-w-xs">
                  Explore our curated apparel, footwear, and accessories tailored for discerning women.
                </p>
              </div>
              <button
                id="btn-empty-cart-explore"
                onClick={() => {
                  setIsCartOpen(false);
                  setActiveView('shop');
                }}
                className="px-6 py-2.5 bg-[#1C1B1F] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors"
              >
                Discover Collection
              </button>
            </div>
          ) : (
            cart.map(item => {
              const currentStock = getAvailableStock(item.product.id, item.selectedColor, item.selectedSize);
              const itemImage = (item.product.colorImages && item.product.colorImages[item.selectedColor]?.[0]) || item.product.images[0];
              return (
                <div key={item.id} className="py-4 flex gap-4 items-start">
                  <img
                    src={itemImage}
                    alt={`${item.product.name} - ${item.selectedColor}`}
                    className="w-20 h-24 object-cover rounded-lg bg-neutral-100 border border-[#E8E2D6] shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-serif font-medium text-neutral-900 line-clamp-1">
                        {item.product.name}
                      </h4>
                      <button
                        id={`btn-remove-cart-${item.id}`}
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-rose-600 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-neutral-500">
                      <span>{item.selectedColor}</span>
                      <span>•</span>
                      <span>Size {item.selectedSize}</span>
                    </div>

                    {/* Stock Alert in Cart */}
                    {currentStock <= 3 && currentStock > 0 && (
                      <p className="text-[10px] font-semibold text-amber-700 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        Only {currentStock} available in inventory
                      </p>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      {/* Quantity Controller */}
                      <div className="flex items-center border border-[#E0D7C6] rounded-lg bg-[#FAF9F6]">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-xs text-neutral-600 hover:bg-neutral-200 rounded-l"
                        >
                          -
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= currentStock}
                          className="w-6 h-6 flex items-center justify-center text-xs text-neutral-600 hover:bg-neutral-200 rounded-r disabled:opacity-30"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-neutral-900">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer / Summary / Checkout Buttons */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-[#E8E2D6] bg-[#FAF9F6] space-y-4">
            
            {/* Promo Code Form */}
            {appliedPromoCode ? (
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Promo <strong>{appliedPromoCode.code}</strong> Applied</span>
                </div>
                <button
                  onClick={removePromoCode}
                  className="text-xs text-neutral-500 hover:text-neutral-900 underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={e => setPromoInput(e.target.value)}
                  placeholder="Voucher or code (e.g. AURA10)"
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-neutral-800 text-white rounded-lg text-xs font-semibold hover:bg-black transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            {promoMessage && (
              <p className={`text-[11px] ${promoMessage.isError ? 'text-rose-600' : 'text-emerald-700'}`}>
                {promoMessage.text}
              </p>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-neutral-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-neutral-900 font-medium">${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Atelier Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="text-neutral-900 font-medium">
                  {amountNeededForFreeShipping === 0 ? 'Complimentary' : '$15.00'}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8.25%)</span>
                <span className="text-neutral-900 font-medium">
                  ${((Math.max(0, subtotal - discount)) * 0.0825).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-neutral-900 pt-2 border-t border-[#E8E2D6]">
                <span>Total Estimated</span>
                <span>${getCartTotal(amountNeededForFreeShipping === 0 ? 0 : 15).toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout Action Buttons */}
            <div className="space-y-2">
              <button
                id="btn-cart-checkout"
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#B87333]" />
                <span>256-Bit SSL Encrypted & Protected Checkout</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
