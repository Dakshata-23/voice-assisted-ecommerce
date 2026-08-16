import React from 'react';
import { 
  CheckCircle2, 
  Package, 
  Truck, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Download, 
  Clock,
  MapPin,
  CreditCard
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const OrderConfirmation: React.FC = () => {
  const { currentOrder, setActiveView, setIsStylistModalOpen } = useStore();

  if (!currentOrder) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-serif font-medium text-neutral-900">No active order found</h2>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-2.5 bg-[#1C1B1F] text-white rounded-full text-xs uppercase tracking-wider"
        >
          Return to Boutique
        </button>
      </div>
    );
  }

  const deliveryDays = currentOrder.deliveryMethod === 'express' ? 2 : currentOrder.deliveryMethod === 'same_day' ? 0 : 4;
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + deliveryDays);
  const formattedDelivery = deliveryDays === 0
    ? 'Today by 8:00 PM'
    : estimatedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Top Banner Celebration */}
      <div className="text-center space-y-3 bg-[#FAF7F0] border border-[#E0D7C6] rounded-2xl p-8 sm:p-10 shadow-xs">
        <div className="w-16 h-16 bg-[#1C1B1F] text-[#E8D5B5] rounded-full flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-9 h-9 text-[#E8D5B5]" />
        </div>

        <div className="space-y-1">
          <span className="text-xs uppercase font-bold tracking-widest text-[#B87333]">
            ORDER CONFIRMED & AUTHORIZED
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-medium text-neutral-900">
            Thank You For Your Patronage
          </h1>
          <p className="text-sm text-neutral-600 max-w-md mx-auto font-light">
            Your atelier order <strong className="text-neutral-900 font-mono">{currentOrder.orderNumber || currentOrder.id}</strong> has been secured. Our master artisans are preparing your pieces.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-neutral-700 bg-white border border-[#E0D7C6] px-3.5 py-1.5 rounded-full font-medium shadow-2xs">
            <Truck className="w-3.5 h-3.5 text-[#B87333]" />
            Estimated Arrival: <strong>{formattedDelivery}</strong>
          </span>
        </div>
      </div>

      {/* Real-time Order Tracking Timeline */}
      <div className="p-6 rounded-2xl bg-white border border-[#E8E2D6] shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-[#E8E2D6] pb-3">
          <h3 className="text-base font-serif font-semibold text-neutral-900">
            Real-Time Atelier Fulfillment Status
          </h3>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            Status: {currentOrder.status.toUpperCase()}
          </span>
        </div>

        {/* Stepper Timeline */}
        <div className="grid grid-cols-4 gap-2 text-center text-xs">
          
          <div className="space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#1C1B1F] text-white flex items-center justify-center mx-auto shadow-xs font-bold text-xs">
              ✓
            </div>
            <div>
              <p className="font-semibold text-neutral-900">Confirmed</p>
              <p className="text-[10px] text-neutral-400">Payment Authorized</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#EAE2D2] text-[#664C2E] flex items-center justify-center mx-auto font-bold text-xs border border-[#DDD3C0] animate-pulse">
              2
            </div>
            <div>
              <p className="font-semibold text-neutral-900">Garment Prep</p>
              <p className="text-[10px] text-neutral-400">Steaming & Packaging</p>
            </div>
          </div>

          <div className="space-y-2 opacity-50">
            <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 flex items-center justify-center mx-auto text-xs">
              3
            </div>
            <div>
              <p className="font-semibold text-neutral-700">Dispatch</p>
              <p className="text-[10px] text-neutral-400">Courier Handover</p>
            </div>
          </div>

          <div className="space-y-2 opacity-50">
            <div className="w-8 h-8 rounded-full bg-neutral-100 text-neutral-500 flex items-center justify-center mx-auto text-xs">
              4
            </div>
            <div>
              <p className="font-semibold text-neutral-700">Delivery</p>
              <p className="text-[10px] text-neutral-400">White-Glove Arrival</p>
            </div>
          </div>

        </div>
      </div>

      {/* Order Itemized Summary */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left: Pieces in this order (7 cols) */}
        <div className="md:col-span-7 space-y-4">
          <h3 className="text-base font-serif font-semibold text-neutral-900">
            Atelier Pieces in this Parcel
          </h3>

          <div className="divide-y divide-[#E8E2D6] border border-[#E8E2D6] rounded-2xl bg-white p-4 shadow-xs">
            {currentOrder.items.map(item => {
              const itemImage = (item.product.colorImages && item.product.colorImages[item.selectedColor]?.[0]) || item.product.images[0];
              return (
                <div key={item.id} className="py-3 flex gap-4 items-center">
                  <img
                    src={itemImage}
                    alt={`${item.product.name} - ${item.selectedColor}`}
                    className="w-16 h-20 object-cover rounded-lg bg-neutral-100 border border-[#E8E2D6]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 text-xs space-y-0.5">
                    <h4 className="font-serif font-medium text-neutral-900 text-sm">{item.product.name}</h4>
                    <p className="text-neutral-500">
                      Shade: {item.selectedColor} • Size: {item.selectedSize}
                    </p>
                    <p className="text-neutral-500">Quantity: {item.quantity}</p>
                    <p className="font-semibold text-neutral-900 pt-1">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Shipping & Payment Snapshot (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <h3 className="text-base font-serif font-semibold text-neutral-900">
            Logistics & Payment Details
          </h3>

          <div className="p-5 rounded-2xl bg-[#FAF9F6] border border-[#E8E2D6] space-y-4 text-xs">
            {/* Address */}
            <div className="space-y-1">
              <p className="font-semibold text-neutral-900 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B87333]" />
                <span>Destination</span>
              </p>
              <p className="text-neutral-700">{currentOrder.shippingAddress.fullName}</p>
              <p className="text-neutral-500">
                {currentOrder.shippingAddress.street}
                {currentOrder.shippingAddress.apartment ? `, ${currentOrder.shippingAddress.apartment}` : ''}
              </p>
              <p className="text-neutral-500">
                {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.state} {currentOrder.shippingAddress.zipCode}
              </p>
              <p className="text-neutral-500">{currentOrder.shippingAddress.phone}</p>
            </div>

            {/* Payment Method */}
            <div className="border-t border-[#E8E2D6] pt-3 space-y-1">
              <p className="font-semibold text-neutral-900 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#B87333]" />
                <span>Payment Authorization</span>
              </p>
              <p className="text-neutral-700">{currentOrder.paymentMethod.providerName}</p>
              <p className="text-neutral-500">Transaction Status: Settled & Verified</p>
            </div>

            {/* Price Total */}
            <div className="border-t border-[#E8E2D6] pt-3 space-y-1.5">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span>${currentOrder.subtotal.toFixed(2)}</span>
              </div>
              {currentOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-${currentOrder.discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span>{(currentOrder.shippingFee ?? currentOrder.shippingCost ?? 0) === 0 ? 'Complimentary' : `$${(currentOrder.shippingFee ?? currentOrder.shippingCost ?? 0).toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-neutral-900 pt-1 border-t border-[#E8E2D6]">
                <span>Total Paid</span>
                <span>${currentOrder.total.toFixed(2)}</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-[#E8E2D6]">
        <button
          id="btn-goto-dashboard"
          onClick={() => setActiveView('dashboard')}
          className="px-6 py-3 bg-[#1C1B1F] text-white hover:bg-black text-xs font-semibold tracking-wider uppercase rounded-xl shadow-md transition-all flex items-center gap-2"
        >
          <Package className="w-4 h-4" />
          <span>View in User Dashboard</span>
        </button>

        <button
          id="btn-ask-stylist-after-order"
          onClick={() => setIsStylistModalOpen(true)}
          className="px-6 py-3 bg-[#FAF7F0] border border-[#E0D7C6] text-[#54412B] hover:bg-[#F2ECE1] text-xs font-semibold tracking-wider uppercase rounded-xl transition-all flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-[#B87333]" />
          <span>Ask AI Stylist How to Style These Pieces</span>
        </button>

        <button
          id="btn-continue-shopping"
          onClick={() => setActiveView('shop')}
          className="px-6 py-3 bg-white border border-neutral-300 text-neutral-800 hover:bg-neutral-50 text-xs font-semibold tracking-wider uppercase rounded-xl transition-all"
        >
          <span>Continue Shopping</span>
        </button>
      </div>

    </div>
  );
};
