import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  Truck, 
  ArrowLeft, 
  Check, 
  Sparkles, 
  Building, 
  AlertCircle,
  HelpCircle,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../context/StoreContext';
import { Address } from '../types';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    user,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal,
    appliedPromoCode,
    setActiveView,
    placeOrder,
    loginWithGoogle
  } = useStore();

  const defaultAddr: Address = user?.savedAddresses?.[0] || {
    id: 'addr_new',
    fullName: user?.name || 'Dakshata Shukla',
    street: '742 Evergreen Terrace',
    apartment: 'Apt 4B',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94107',
    country: 'United States',
    phone: '+1 (555) 234-5678',
    isDefault: true
  };

  const [shippingAddress, setShippingAddress] = useState<Address>(defaultAddr);
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express' | 'same_day'>('standard');
  const [paymentType, setPaymentType] = useState<'card' | 'gpay' | 'applepay' | 'klarna' | 'paypal'>('card');
  
  // Card Details State
  const [cardHolder, setCardHolder] = useState(user?.name || 'Dakshata Shukla');
  const [cardNumber, setCardNumber] = useState('4242 4242 4242 4242');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-serif font-medium text-neutral-900">Your bag is empty</h2>
        <p className="text-sm text-neutral-500">Please add items to your shopping bag before proceeding to checkout.</p>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-2.5 bg-[#1C1B1F] text-white rounded-full text-xs uppercase tracking-wider font-semibold"
        >
          Explore Boutique
        </button>
      </div>
    );
  }

  const subtotal = getCartSubtotal();
  const discount = getCartDiscount();
  const shippingFee = deliveryMethod === 'express' ? 15 : deliveryMethod === 'same_day' ? 35 : (subtotal >= 200 ? 0 : 15);
  const total = getCartTotal(shippingFee);

  const formatCardNumber = (val: string) => {
    const clean = val.replace(/\D/g, '').substring(0, 16);
    const parts = clean.match(/[\s\S]{1,4}/g) || [];
    setCardNumber(parts.join(' '));
  };

  const formatExpiry = (val: string) => {
    const clean = val.replace(/\D/g, '').substring(0, 4);
    if (clean.length >= 3) {
      setCardExpiry(`${clean.slice(0, 2)}/${clean.slice(2, 4)}`);
    } else {
      setCardExpiry(clean);
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsProcessing(true);

    try {
      // Simulate secure authorization API call
      const res = await fetch('/api/checkout/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          paymentMethod: paymentType,
          items: cart.map(i => ({ id: i.product.id, qty: i.quantity }))
        })
      });

      if (!res.ok) {
        throw new Error('Payment authorization failed.');
      }

      const paymentInfo = {
        type: paymentType,
        last4: paymentType === 'card' ? cardNumber.replace(/\s/g, '').slice(-4) || '4242' : '4242',
        providerName:
          paymentType === 'gpay'
            ? 'Google Pay'
            : paymentType === 'applepay'
            ? 'Apple Pay'
            : paymentType === 'klarna'
            ? 'Klarna (Pay in 4)'
            : paymentType === 'paypal'
            ? 'PayPal Express'
            : `Visa Card ending in ${cardNumber.replace(/\s/g, '').slice(-4) || '4242'}`
      };

      // Place order and deduct real-time stock
      await placeOrder({
        shippingAddress,
        deliveryMethod,
        paymentMethod: paymentInfo
      });

      // Confetti celebration
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E8D5B5', '#1C1B1F', '#B87333', '#8B1E1E']
        });
      } catch (err) {
        // Ignore if confetti context isn't ready
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred during payment processing.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Breadcrumb */}
      <div className="flex items-center justify-between border-b border-[#E8E2D6] pb-4">
        <button
          id="btn-checkout-back-to-shop"
          onClick={() => setActiveView('shop')}
          className="flex items-center gap-2 text-xs font-medium text-neutral-600 hover:text-black"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Boutique</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-800">
          <Lock className="w-3.5 h-3.5 text-emerald-700" />
          <span>Encrypted 256-Bit SSL Checkout</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        
        {/* Left: Checkout Configuration Form (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* User Sign-In Notice if Guest */}
          {!user && (
            <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E0D7C6] flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-neutral-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
                  Sign in with Google for 1-Click Checkout
                </p>
                <p className="text-[11px] text-neutral-500 font-light">
                  Save addresses, earn atelier points, and automatically sync your order history.
                </p>
              </div>
              <button
                id="btn-checkout-quick-google-login"
                type="button"
                onClick={() => loginWithGoogle()}
                className="px-4 py-2 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold rounded-lg shadow-xs shrink-0"
              >
                Sign In with Google
              </button>
            </div>
          )}

          <form onSubmit={handleSubmitOrder} className="space-y-8">
            
            {/* Step 1: Shipping Address */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E8E2D6] pb-2">
                <h3 className="text-lg font-serif font-medium text-neutral-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1C1B1F] text-white text-xs flex items-center justify-center font-sans font-bold">
                    1
                  </span>
                  <span>Delivery Address</span>
                </h3>
                {user && (
                  <span className="text-xs text-neutral-500">
                    Pre-filled for {user.name}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block text-neutral-700 font-medium mb-1">Full Recipient Name</label>
                  <input
                    id="input-shipping-name"
                    type="text"
                    required
                    value={shippingAddress.fullName}
                    onChange={e => setShippingAddress({ ...shippingAddress, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-neutral-700 font-medium mb-1">Street Address</label>
                  <input
                    id="input-shipping-street"
                    type="text"
                    required
                    value={shippingAddress.street}
                    onChange={e => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    placeholder="e.g. 742 Evergreen Terrace"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 font-medium mb-1">Apartment, Suite, Unit (Optional)</label>
                  <input
                    id="input-shipping-apt"
                    type="text"
                    value={shippingAddress.apartment || ''}
                    onChange={e => setShippingAddress({ ...shippingAddress, apartment: e.target.value })}
                    placeholder="Apt 4B"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 font-medium mb-1">City</label>
                  <input
                    id="input-shipping-city"
                    type="text"
                    required
                    value={shippingAddress.city}
                    onChange={e => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 font-medium mb-1">State / Province</label>
                  <input
                    id="input-shipping-state"
                    type="text"
                    required
                    value={shippingAddress.state}
                    onChange={e => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div>
                  <label className="block text-neutral-700 font-medium mb-1">Postal / ZIP Code</label>
                  <input
                    id="input-shipping-zip"
                    type="text"
                    required
                    value={shippingAddress.zipCode}
                    onChange={e => setShippingAddress({ ...shippingAddress, zipCode: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-neutral-700 font-medium mb-1">Mobile Phone (For courier delivery notifications)</label>
                  <input
                    id="input-shipping-phone"
                    type="tel"
                    required
                    value={shippingAddress.phone}
                    onChange={e => setShippingAddress({ ...shippingAddress, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Shipping Speed & Courier Protocol */}
            <div className="space-y-4">
              <div className="border-b border-[#E8E2D6] pb-2">
                <h3 className="text-lg font-serif font-medium text-neutral-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1C1B1F] text-white text-xs flex items-center justify-center font-sans font-bold">
                    2
                  </span>
                  <span>Delivery Speed</span>
                </h3>
              </div>

              <div className="space-y-2.5">
                
                {/* Standard */}
                <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  deliveryMethod === 'standard'
                    ? 'border-[#1C1B1F] bg-[#FAF9F6] ring-1 ring-black'
                    : 'border-[#E0D7C6] bg-white hover:bg-neutral-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'standard'}
                      onChange={() => setDeliveryMethod('standard')}
                      className="text-neutral-900 focus:ring-black"
                    />
                    <div>
                      <p className="text-xs font-semibold text-neutral-900">Complimentary Atelier Standard Delivery</p>
                      <p className="text-[11px] text-neutral-500">3-5 business days • Signature required upon delivery</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-neutral-900">
                    {subtotal >= 200 ? 'FREE' : '$15.00'}
                  </span>
                </label>

                {/* Express Priority */}
                <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  deliveryMethod === 'express'
                    ? 'border-[#1C1B1F] bg-[#FAF9F6] ring-1 ring-black'
                    : 'border-[#E0D7C6] bg-white hover:bg-neutral-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'express'}
                      onChange={() => setDeliveryMethod('express')}
                      className="text-neutral-900 focus:ring-black"
                    />
                    <div>
                      <p className="text-xs font-semibold text-neutral-900">Express Air Priority</p>
                      <p className="text-[11px] text-neutral-500">2 business days via FedEx Luxury Express</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-neutral-900">$15.00</span>
                </label>

                {/* White Glove Same-Day */}
                <label className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                  deliveryMethod === 'same_day'
                    ? 'border-[#1C1B1F] bg-[#FAF9F6] ring-1 ring-black'
                    : 'border-[#E0D7C6] bg-white hover:bg-neutral-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="deliveryMethod"
                      checked={deliveryMethod === 'same_day'}
                      onChange={() => setDeliveryMethod('same_day')}
                      className="text-neutral-900 focus:ring-black"
                    />
                    <div>
                      <p className="text-xs font-semibold text-neutral-900 flex items-center gap-1.5">
                        <span>White-Glove Same-Day Concierge</span>
                        <span className="text-[9px] uppercase tracking-wider bg-[#E8D5B5] text-[#54412B] px-1.5 py-0.2 rounded font-bold">
                          VIP
                        </span>
                      </p>
                      <p className="text-[11px] text-neutral-500">Delivered today in custom garment dust bags by 8 PM</p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-neutral-900">$35.00</span>
                </label>

              </div>
            </div>

            {/* Step 3: Secure Payment Gateways */}
            <div className="space-y-4">
              <div className="border-b border-[#E8E2D6] pb-2">
                <h3 className="text-lg font-serif font-medium text-neutral-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#1C1B1F] text-white text-xs flex items-center justify-center font-sans font-bold">
                    3
                  </span>
                  <span>Payment Gateway</span>
                </h3>
              </div>

              {/* Payment Method Selector Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                
                {/* Credit Card */}
                <button
                  type="button"
                  id="tab-pay-card"
                  onClick={() => setPaymentType('card')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all ${
                    paymentType === 'card'
                      ? 'border-black bg-[#FAF9F6] text-black font-semibold ring-1 ring-black'
                      : 'border-[#E0D7C6] bg-white text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-neutral-800" />
                  <span>Card</span>
                </button>

                {/* Google Pay */}
                <button
                  type="button"
                  id="tab-pay-gpay"
                  onClick={() => setPaymentType('gpay')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all ${
                    paymentType === 'gpay'
                      ? 'border-black bg-[#FAF9F6] text-black font-semibold ring-1 ring-black'
                      : 'border-[#E0D7C6] bg-white text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <div className="w-5 h-5 flex items-center justify-center font-bold text-sm bg-neutral-900 text-white rounded">
                    G
                  </div>
                  <span>Google Pay</span>
                </button>

                {/* Apple Pay */}
                <button
                  type="button"
                  id="tab-pay-applepay"
                  onClick={() => setPaymentType('applepay')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all ${
                    paymentType === 'applepay'
                      ? 'border-black bg-[#FAF9F6] text-black font-semibold ring-1 ring-black'
                      : 'border-[#E0D7C6] bg-white text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <span className="text-base font-serif"></span>
                  <span>Apple Pay</span>
                </button>

                {/* Klarna Pay in 4 */}
                <button
                  type="button"
                  id="tab-pay-klarna"
                  onClick={() => setPaymentType('klarna')}
                  className={`p-3 rounded-xl border text-xs font-medium flex flex-col items-center gap-1.5 transition-all ${
                    paymentType === 'klarna'
                      ? 'border-black bg-[#FAF9F6] text-black font-semibold ring-1 ring-black'
                      : 'border-[#E0D7C6] bg-white text-neutral-600 hover:bg-neutral-50'
                  }`}
                >
                  <span className="text-xs font-bold text-pink-600 font-sans">Klarna.</span>
                  <span>Pay in 4</span>
                </button>

              </div>

              {/* Payment Details Sub-Forms */}
              <div className="p-5 rounded-xl bg-[#FAF9F6] border border-[#E0D7C6] space-y-4">
                
                {paymentType === 'card' && (
                  <div className="space-y-4 text-xs">
                    <div>
                      <label className="block text-neutral-700 font-medium mb-1">Name on Card</label>
                      <input
                        id="input-card-holder"
                        type="text"
                        required
                        value={cardHolder}
                        onChange={e => setCardHolder(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black"
                      />
                    </div>

                    <div>
                      <label className="block text-neutral-700 font-medium mb-1">Card Number</label>
                      <div className="relative">
                        <input
                          id="input-card-number"
                          type="text"
                          required
                          value={cardNumber}
                          onChange={e => formatCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black font-mono"
                        />
                        <div className="absolute right-3 top-2.5 flex items-center gap-1 text-[10px] font-bold text-neutral-400">
                          <span>VISA</span>
                          <span>MC</span>
                          <span>AMEX</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-neutral-700 font-medium mb-1">Expiration (MM/YY)</label>
                        <input
                          id="input-card-expiry"
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={e => formatExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-neutral-700 font-medium mb-1">Security Code (CVV)</label>
                        <input
                          id="input-card-cvc"
                          type="password"
                          maxLength={4}
                          required
                          value={cardCvc}
                          onChange={e => setCardCvc(e.target.value.replace(/\D/g, ''))}
                          placeholder="3 or 4 digits"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E0D7C6] bg-white focus:outline-none focus:ring-1 focus:ring-black font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentType === 'gpay' && (
                  <div className="text-center py-4 space-y-2">
                    <p className="text-xs font-semibold text-neutral-900">Google Pay One-Touch Authorization</p>
                    <p className="text-[11px] text-neutral-500">
                      Click the button below to authorize ${total.toFixed(2)} instantly with your Google account credentials.
                    </p>
                  </div>
                )}

                {paymentType === 'applepay' && (
                  <div className="text-center py-4 space-y-2">
                    <p className="text-xs font-semibold text-neutral-900">Apple Pay Biometric Pass</p>
                    <p className="text-[11px] text-neutral-500">
                      Double-click side button or confirm with Touch ID to complete your atelier purchase.
                    </p>
                  </div>
                )}

                {paymentType === 'klarna' && (
                  <div className="py-2 space-y-2 text-xs text-neutral-700">
                    <p className="font-semibold text-neutral-900">4 Interest-Free Installments of ${(total / 4).toFixed(2)}</p>
                    <ul className="list-disc pl-4 space-y-1 text-[11px] text-neutral-600 font-light">
                      <li>First payment of ${(total / 4).toFixed(2)} due today upon order placement.</li>
                      <li>Remaining 3 payments collected automatically every 2 weeks.</li>
                      <li>Zero interest, no impact on credit score.</li>
                    </ul>
                  </div>
                )}

              </div>
            </div>

            {errorMessage && (
              <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Final Submission Button */}
            <button
              id="btn-submit-order"
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold tracking-widest uppercase rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:bg-neutral-400"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Authorizing Secure Transaction...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-[#E8D5B5]" />
                  <span>Authorize & Complete Order • ${total.toFixed(2)}</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Right: Order Summary Breakdown Sidebar (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-[#FAF9F6] border border-[#E8E2D6] shadow-xs space-y-6">
            
            <h3 className="text-base font-serif font-semibold text-neutral-900 border-b border-[#E8E2D6] pb-3">
              Order Summary ({cart.reduce((a, b) => a + b.quantity, 0)} items)
            </h3>

            {/* Bag Items */}
            <div className="divide-y divide-[#EFE8DC] max-h-80 overflow-y-auto pr-1">
              {cart.map(item => {
                const itemImage = (item.product.colorImages && item.product.colorImages[item.selectedColor]?.[0]) || item.product.images[0];
                return (
                  <div key={item.id} className="py-3 flex gap-3 items-center">
                    <img
                      src={itemImage}
                      alt={`${item.product.name} - ${item.selectedColor}`}
                      className="w-14 h-16 object-cover rounded-lg bg-neutral-100 border border-[#E0D7C6]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 text-xs">
                      <h4 className="font-serif font-medium text-neutral-900 line-clamp-1">{item.product.name}</h4>
                      <p className="text-[11px] text-neutral-500">
                        {item.selectedColor} • Size {item.selectedSize} • Qty: {item.quantity}
                      </p>
                      <p className="font-semibold text-neutral-900 mt-0.5">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Breakdown Costs */}
            <div className="space-y-2 text-xs text-neutral-600 border-t border-[#E8E2D6] pt-4">
              <div className="flex justify-between">
                <span>Merchandise Subtotal</span>
                <span className="font-medium text-neutral-900">${subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Atelier Promo Voucher</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Delivery & Courier</span>
                <span className="font-medium text-neutral-900">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Sales Tax (8.25%)</span>
                <span className="font-medium text-neutral-900">
                  ${((Math.max(0, subtotal - discount)) * 0.0825).toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between text-base font-semibold text-neutral-900 pt-3 border-t border-[#E8E2D6]">
                <span>Total Amount Due</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Atelier Pledge */}
            <div className="p-3.5 rounded-xl bg-white border border-[#E0D7C6] text-[11px] text-neutral-600 space-y-1">
              <p className="font-semibold text-neutral-900">The AURA Atelier Guarantee</p>
              <p className="font-light leading-relaxed">
                Every piece undergoes a multi-point quality inspection before leaving our boutique reserve. Packaged in biodegradable, FSC-certified signature gift boxes.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
