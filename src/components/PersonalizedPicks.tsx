import React from 'react';
import { Sparkles, SlidersHorizontal, RefreshCw, Eye, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

export const PersonalizedPicks: React.FC = () => {
  const {
    user,
    products,
    aiRecommendation,
    isLoadingAI,
    fetchAIRecommendations,
    setIsAuthModalOpen,
    setActiveView,
    setIsStylistModalOpen
  } = useStore();

  // Find products matching the AI recommendations or user preferences
  const recommendedProducts = React.useMemo(() => {
    if (aiRecommendation?.recommendedProductIds && Array.isArray(aiRecommendation.recommendedProductIds) && aiRecommendation.recommendedProductIds.length > 0) {
      const matched = aiRecommendation.recommendedProductIds
        .map(id => products.find(p => p.id === id))
        .filter(Boolean);
      if (matched.length > 0) return matched as typeof products;
    }

    // Fallback if no AI response yet: use user preferences / browsing history
    if (user?.preferences) {
      const favoriteMaterials = user.preferences.favoriteMaterials || [];
      const favoriteOccasions = user.preferences.favoriteOccasions || [];
      if (favoriteMaterials.length > 0 || favoriteOccasions.length > 0) {
        return products
          .filter(p =>
            favoriteOccasions.includes(p.occasion) ||
            favoriteMaterials.some(m => p.material?.toLowerCase().includes(m.toLowerCase()))
          )
          .slice(0, 4);
      }
    }

    // Default top curated picks
    return products.filter(p => p.isBestSeller || p.isNewArrival).slice(0, 4);
  }, [aiRecommendation, user, products]);

  return (
    <section className="bg-[#FAF7F0] border-b border-[#E8E2D6] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAE2D2] border border-[#DDD3C0] text-xs font-semibold text-[#664C2E]">
              <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
              <span>
                {user ? `PERSONALIZED CAPSULE FOR ${user.name.toUpperCase()}` : 'TAILORED ATELIER RECOMMENDATIONS'}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-serif font-light text-[#1C1B1F]">
              {aiRecommendation?.headline || 'Curated to Match Your Distinct Silhouette'}
            </h3>

            <p className="text-sm text-neutral-600 max-w-2xl font-light">
              {aiRecommendation?.curatorNote ||
                'Selected dynamically based on your fabric affinities, occasion calendar, and refined palette.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <>
                <button
                  id="btn-edit-style-profile"
                  onClick={() => setActiveView('dashboard')}
                  className="px-4 py-2 bg-white hover:bg-neutral-50 text-neutral-800 text-xs font-medium rounded-lg border border-[#E0D7C6] transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Edit Preferences</span>
                </button>
                <button
                  id="btn-refresh-ai-capsule"
                  onClick={() => fetchAIRecommendations()}
                  disabled={isLoadingAI}
                  className="px-4 py-2 bg-[#1C1B1F] text-white hover:bg-black text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
                  title="Generate new outfit capsule"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoadingAI ? 'animate-spin' : ''}`} />
                  <span>{isLoadingAI ? 'Curating...' : 'Refresh AI Look'}</span>
                </button>
              </>
            ) : (
              <button
                id="btn-sign-in-for-personalization"
                onClick={() => setIsAuthModalOpen(true)}
                className="px-5 py-2.5 bg-[#1C1B1F] text-white hover:bg-black text-xs font-medium rounded-full transition-all shadow-xs flex items-center gap-2"
              >
                <span>Sign in with Google to sync taste</span>
              </button>
            )}
          </div>
        </div>

        {/* AI Style Tips Banner */}
        {aiRecommendation?.styleTips && aiRecommendation.styleTips.length > 0 && (
          <div className="p-4 sm:p-5 rounded-xl bg-white border border-[#E5DDCB] shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-neutral-700">
            {aiRecommendation.styleTips.map((tip, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#F0EAE1] text-[#7A5835] font-serif font-bold flex items-center justify-center shrink-0 text-xs">
                  {idx + 1}
                </span>
                <p className="leading-relaxed text-neutral-600 font-light">{tip}</p>
              </div>
            ))}
          </div>
        )}

        {/* Product Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedProducts.map(prod => (
            <ProductCard key={prod.id} product={prod} isPersonalizedPick />
          ))}
        </div>

      </div>
    </section>
  );
};
