import React from 'react';
import { X, Sparkles, ShieldCheck, Heart, Package, ArrowRight, UserCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const GoogleAuthModal: React.FC = () => {
  const { isAuthModalOpen, setIsAuthModalOpen, loginWithGoogle } = useStore();

  if (!isAuthModalOpen) return null;

  const handleGoogleSignIn = () => {
    loginWithGoogle();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden border border-[#E8E2D6] p-8 sm:p-10 animate-in zoom-in-95 duration-200 text-center space-y-6"
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          id="btn-close-auth-modal"
          onClick={() => setIsAuthModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Icon & Heading */}
        <div className="space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF7F0] border border-[#E0D7C6] flex items-center justify-center mx-auto shadow-xs">
            <Sparkles className="w-7 h-7 text-[#B87333]" />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#B87333]">
              AURA HAUTE ATELIER
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-medium text-neutral-900">
              Personalize Your Silhouette
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 font-light max-w-sm mx-auto leading-relaxed">
              Sign in with Google to unlock AI-powered personal stylist recommendations tailored to your unique taste, size, and event calendar.
            </p>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E8E2D6] flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-neutral-900">AI Personal Stylist</h4>
              <p className="text-[11px] text-neutral-500">Wardrobe capsules based on your browsing</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E8E2D6] flex items-start gap-2.5">
            <Package className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-neutral-900">Real-Time Tracking</h4>
              <p className="text-[11px] text-neutral-500">Live order status and atelier reserve sync</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E8E2D6] flex items-start gap-2.5">
            <Heart className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-neutral-900">Saved Wishlist</h4>
              <p className="text-[11px] text-neutral-500">Preserve favorites across all your devices</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E8E2D6] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#B87333] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-semibold text-neutral-900">1-Click Checkout</h4>
              <p className="text-[11px] text-neutral-500">Fast encrypted address & card recall</p>
            </div>
          </div>
        </div>

        {/* Google Sign In Button */}
        <div className="space-y-3 pt-2">
          <button
            id="btn-google-oauth-login"
            onClick={handleGoogleSignIn}
            className="w-full py-3.5 px-6 rounded-xl border border-[#D5C9B7] bg-white hover:bg-[#FAF9F6] text-neutral-900 text-xs font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-3 group"
          >
            {/* Google Vector Icon */}
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
              />
            </svg>
            <span>Continue with Google</span>
            <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            id="btn-continue-as-guest"
            onClick={() => setIsAuthModalOpen(false)}
            className="text-xs text-neutral-500 hover:text-neutral-900 transition-colors py-1 block mx-auto underline font-light"
          >
            Continue browsing as guest
          </button>
        </div>

        <p className="text-[10px] text-neutral-400 font-light">
          By continuing, you agree to AURA Haute Atelier Terms of Service and Privacy Protocol.
        </p>

      </div>
    </div>
  );
};
