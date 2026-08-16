import React from 'react';
import { Sparkles, ArrowRight, Shield, RefreshCw, Feather } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCategory, ProductOccasion } from '../types';

export const HeroBanner: React.FC = () => {
  const { setFilters, setActiveView, setIsStylistModalOpen } = useStore();

  const handleOccasionJump = (occasion: ProductOccasion) => {
    setFilters(prev => ({
      ...prev,
      occasions: [occasion]
    }));
    setActiveView('shop');
  };

  const handleCategoryJump = (category: ProductCategory) => {
    setFilters(prev => ({
      ...prev,
      category,
      subCategory: 'all'
    }));
    setActiveView('shop');
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] border-b border-[#E8E2D6]">
      {/* Editorial Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2EDE4] border border-[#E0D7C6] text-xs font-medium text-[#6B5740] tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
              <span>AUTUMN / WINTER 2026 ATELIER RELEASE</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-[#1C1B1F] tracking-tight leading-[1.1]">
                Effortless Grace, <br />
                <span className="italic font-normal font-serif">Tailored for Modern Women.</span>
              </h2>
              <p className="text-base sm:text-lg text-neutral-600 font-light max-w-xl leading-relaxed">
                Discover masterfully crafted Grade-6A mulberry silks, virgin wool tailoring, and Tuscan leather footwear. Enhanced with real-time atelier inventory and personalized AI styling capsules.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                id="btn-hero-explore-collection"
                onClick={() => handleCategoryJump('all')}
                className="px-7 py-3.5 bg-[#1C1B1F] text-white rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-black transition-all shadow-md hover:shadow-lg flex items-center gap-2.5 group"
              >
                <span>EXPLORE ALL PIECES</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="btn-hero-ai-capsule"
                onClick={() => setIsStylistModalOpen(true)}
                className="px-6 py-3.5 bg-[#FAF9F6] border border-[#D5CABB] text-[#3D2D1B] rounded-full text-xs font-semibold tracking-widest uppercase hover:bg-[#F2ECE1] transition-all flex items-center gap-2 shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-[#B87333]" />
                <span>STYLE MY LOOK</span>
              </button>
            </div>

            {/* Quick Occasion Jump Pills */}
            <div className="pt-4 space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">
                Browse by Curated Occasion:
              </span>
              <div className="flex flex-wrap gap-2">
                {(['Cocktail & Gala', 'Work & Power Suit', 'Resort & Vacation', 'Daily Elegance', 'Weekend Brunch'] as ProductOccasion[]).map(occ => (
                  <button
                    key={occ}
                    id={`btn-occ-${occ.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    onClick={() => handleOccasionJump(occ)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-[#F2EDE4] hover:bg-[#E8DFCFC] text-neutral-800 hover:text-black border border-[#E2DACD] transition-colors"
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </div>

            {/* Value Props */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E8E2D6]/80 text-neutral-700">
              <div className="flex items-start gap-2.5">
                <Feather className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-neutral-900">100% Pure Fibers</h4>
                  <p className="text-[11px] text-neutral-500">Italian silk, virgin wool & leather</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <RefreshCw className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-neutral-900">Live Inventory</h4>
                  <p className="text-[11px] text-neutral-500">Real-time stock reserve updates</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-semibold text-neutral-900">Secure Gateways</h4>
                  <p className="text-[11px] text-neutral-500">Apple Pay, G-Pay, Cards & Klarna</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Visual Editorial Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-neutral-100 aspect-[4/5] border border-[#E8E2D6]">
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=80"
                alt="Aura Silk Bias-Cut Dress Haute Atelier"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating Product Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-[#E0D7C6] shadow-lg flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#B87333]">
                    FEATURED SILHOUETTE
                  </span>
                  <h3 className="text-sm font-semibold text-neutral-900 font-serif">
                    Mulberry Silk Bias-Cut Midi Dress
                  </h3>
                  <p className="text-xs text-neutral-500">100% Grade 6A Italian Silk • $285</p>
                </div>
                <button
                  id="btn-hero-quick-explore-dress"
                  onClick={() => handleCategoryJump('women-apparel')}
                  className="px-3.5 py-2 bg-[#1C1B1F] text-white rounded-lg text-xs font-medium hover:bg-black transition-colors"
                >
                  View Look
                </button>
              </div>
            </div>

            {/* Secondary Floating Capsule Badge */}
            <div className="hidden sm:flex absolute -top-4 -left-6 bg-[#FAF9F6] border border-[#D5CABB] rounded-xl p-3 shadow-xl items-center gap-3 max-w-[210px]">
              <div className="w-10 h-10 rounded-lg bg-[#EFE9DD] flex items-center justify-center text-[#B87333] shrink-0 font-serif font-bold text-base">
                22m
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold text-neutral-900 leading-tight">22 Momme Silk</p>
                <p className="text-[10px] text-neutral-500">Heavier, lustrous & non-transparent</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
