import React from 'react';
import { Sparkles, ArrowRight, Shield, RefreshCw, Feather } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCategory, ProductOccasion } from '../types';
import { motion } from 'motion/react';

export const HeroBanner: React.FC = () => {
  const { setFilters, setActiveView, setIsStylistModalOpen } = useStore();

  const handleOccasionJump = (occasion: ProductOccasion) => {
    setFilters(prev => ({
      ...prev,
      occasions: [occasion]
    }));
    setActiveView('shop');
    setTimeout(() => {
      document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleCategoryJump = (category: ProductCategory) => {
    setFilters(prev => ({
      ...prev,
      category,
      subCategory: 'all'
    }));
    setActiveView('shop');
    setTimeout(() => {
      document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Animation variants
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] border-b border-[#E8E2D6] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Editorial Copy */}
          <motion.div 
            className="lg:col-span-6 space-y-8"
            variants={staggerContainer}
            initial="hidden"
            animate="show"
          >
            
            <motion.div variants={fadeUp} className="inline-flex items-center gap-3">
              <div className="w-8 h-[1px] bg-[#B87333]"></div>
              <span className="text-[10px] font-bold text-[#B87333] tracking-[0.2em] uppercase">Autumn / Winter Atelier</span>
            </motion.div>

            <motion.div variants={fadeUp} className="space-y-4">
              <h2 className="text-5xl sm:text-6xl lg:text-[72px] font-serif font-light text-[#111111] tracking-tight leading-[1.05]">
                Effortless Grace, <br />
                <span className="italic font-normal font-serif text-[#4A3C31]">Redefined.</span>
              </h2>
              <p className="text-lg text-neutral-500 font-light max-w-md leading-relaxed">
                Discover masterfully crafted Grade-6A mulberry silks, virgin wool tailoring, and Tuscan leather footwear.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => handleCategoryJump('all')}
                className="px-8 py-4 bg-[#111111] text-white rounded-none border border-[#111111] text-xs font-medium tracking-[0.15em] uppercase hover:bg-white hover:text-[#111111] transition-all duration-500 flex items-center gap-3 group shadow-xl cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <button
                onClick={() => setIsStylistModalOpen(true)}
                className="px-8 py-4 bg-transparent border border-[#D5CABB] text-[#3D2D1B] rounded-none text-xs font-medium tracking-[0.15em] uppercase hover:bg-[#F2ECE1] hover:border-[#F2ECE1] transition-all duration-500 flex items-center gap-2 group cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#B87333] group-hover:scale-110 transition-transform duration-300" />
                <span>AI Stylist</span>
              </button>
            </motion.div>

            {/* Quick Occasion Jump Pills */}
            <motion.div variants={fadeUp} className="pt-8 space-y-4 border-t border-[#E8E2D6]/80">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 block">
                Curated Occasions
              </span>
              <div className="flex flex-wrap gap-3">
                {(['Party', 'Formals', 'Traditional & Ethnic'] as ProductOccasion[]).map(occ => (
                  <button
                    key={occ}
                    onClick={() => handleOccasionJump(occ)}
                    className="text-[11px] px-4 py-2 bg-transparent hover:bg-[#F2EDE4] text-neutral-600 hover:text-black border border-[#E8E2D6] transition-all duration-300 uppercase tracking-wider cursor-pointer"
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </motion.div>

          </motion.div>

          {/* Right Visual Editorial Collage */}
          <motion.div 
            className="lg:col-span-6 relative h-[600px] w-full mt-8 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="absolute inset-0 rounded-tl-[120px] rounded-br-[120px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] bg-neutral-100 border border-[#E8E2D6]">
              <motion.img
                src="/hero.jpg"
                alt="Aura Emerald Silk Maxi Dress Haute Atelier"
                className="w-full h-full object-cover object-[center_top]"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "mirror" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Floating Product Badge (Glassmorphism) */}
            <motion.div 
              className="absolute -bottom-6 sm:left-10 right-6 sm:right-auto p-6 w-[280px] bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#B87333]">
                  Featured Look
                </span>
                <Feather className="w-3.5 h-3.5 text-[#B87333]" />
              </div>
              <h3 className="text-sm font-semibold text-[#111111] font-serif mb-1">
                Emerald Silk Maxi Dress
              </h3>
              <p className="text-[11px] text-neutral-500 mb-5">100% Grade 6A Italian Silk</p>
              
              <button
                onClick={() => handleCategoryJump('women-apparel')}
                className="w-full py-3 bg-transparent border border-[#111111] text-[#111111] text-[10px] font-semibold tracking-[0.15em] uppercase hover:bg-[#111111] hover:text-white transition-colors duration-300 cursor-pointer"
              >
                Shop The Look
              </button>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
