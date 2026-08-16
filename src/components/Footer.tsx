import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Mail, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCategory } from '../types';

export const Footer: React.FC = () => {
  const { setFilters, setActiveView, setIsStylistModalOpen } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const handleCategoryJump = (cat: ProductCategory) => {
    setFilters(prev => ({ ...prev, category: cat, subCategory: 'all' }));
    setActiveView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#161518] text-[#F3EFE6] pt-16 pb-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter & Atelier Invitation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-neutral-800 items-center">
          <div className="lg:col-span-7 space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#E8D5B5]">
              ATELIER PRIVATE DISPATCH
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-light text-white">
              Receive First Access to Limited Capsule Drops
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 font-light max-w-md">
              Receive private invitations to seasonal haute releases, private salon previews, and bespoke wardrobe guidance.
            </p>
          </div>

          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="p-4 rounded-xl bg-neutral-900 border border-[#E8D5B5]/40 text-xs text-[#E8D5B5] flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Thank you. You have been enrolled in the private atelier ledger.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  className="flex-1 px-4 py-3 rounded-xl bg-neutral-900 border border-neutral-700 text-xs text-white placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-[#E8D5B5]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#E8D5B5] hover:bg-[#F2E5CE] text-neutral-950 font-semibold text-xs rounded-xl tracking-wider uppercase transition-colors shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Four Column Directory */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs font-light">
          
          {/* Col 1: Haute Categories */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-white">
              Atelier Collections
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <button onClick={() => handleCategoryJump('women-apparel')} className="hover:text-white transition-colors">
                  Women's Apparel & Gowns
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryJump('footwear')} className="hover:text-white transition-colors">
                  Italian Footwear & Mules
                </button>
              </li>
              <li>
                <button onClick={() => handleCategoryJump('all')} className="hover:text-white transition-colors">
                  Complete Atelier Catalog
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Occasions */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-white">
              Occasion Dressing
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li><span className="hover:text-white cursor-pointer">Cocktail & Black Tie Gala</span></li>
              <li><span className="hover:text-white cursor-pointer">Executive Tailoring & Work</span></li>
              <li><span className="hover:text-white cursor-pointer">Mediterranean Resort & Holiday</span></li>
              <li><span className="hover:text-white cursor-pointer">Weekend Brunches & Luncheons</span></li>
            </ul>
          </div>

          {/* Col 3: Services & Innovation */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-white">
              Client Experience
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li>
                <button onClick={() => setIsStylistModalOpen(true)} className="text-[#E8D5B5] hover:underline flex items-center gap-1 font-medium">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Personal Stylist</span>
                </button>
              </li>
              <li><span className="hover:text-white cursor-pointer">White-Glove Delivery Protocol</span></li>
              <li><span className="hover:text-white cursor-pointer">Atelier Real-Time Inventory</span></li>
              <li><span className="hover:text-white cursor-pointer">30-Day Complimentary Returns</span></li>
            </ul>
          </div>

          {/* Col 4: Brand Essence */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-sm tracking-wider uppercase text-white">
              AURA Atelier
            </h4>
            <p className="text-neutral-400 leading-relaxed">
              Designed for the modern woman who demands purity in fabric and precision in cut. Crafted exclusively from organic Grade-6A Mulberry silk, Italian virgin wool, and sustainably tanned Tuscan leathers.
            </p>
          </div>

        </div>

        {/* Bottom Payment Badges & Copyright */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-500 text-xs">
          <p>© 2026 AURA Haute Atelier Inc. All Rights Reserved.</p>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="font-bold text-neutral-400 tracking-wider">SECURE PAYMENTS</span>
            <span>•</span>
            <span>Google Pay</span>
            <span>Apple Pay</span>
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Klarna (Pay in 4)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
