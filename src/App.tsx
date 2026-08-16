import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { PersonalizedPicks } from './components/PersonalizedPicks';
import { ProductFilterBar } from './components/ProductFilterBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { OrderConfirmation } from './components/OrderConfirmation';
import { UserDashboard } from './components/UserDashboard';
import { QuickViewModal } from './components/QuickViewModal';
import { GoogleAuthModal } from './components/GoogleAuthModal';
import { AIStylistModal } from './components/AIStylistModal';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { Footer } from './components/Footer';
import { Sparkles, RotateCcw, PackageSearch } from 'lucide-react';

const MainContent: React.FC = () => {
  const { 
    activeView, 
    filteredProducts, 
    filters, 
    resetFilters,
    user,
    setIsAuthModalOpen
  } = useStore();

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1B1F] flex flex-col font-sans selection:bg-[#E8D5B5] selection:text-neutral-900">
      <Navbar />

      <main className="flex-1">
        {activeView === 'shop' && (
          <div>
            <HeroBanner />
            <PersonalizedPicks />
            <ProductFilterBar />

            {/* Main Product Catalog Grid */}
            <section id="product-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 border-b border-[#E8E2D6] pb-4">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-serif font-medium text-neutral-900 capitalize">
                    {filters.category === 'all'
                      ? 'The Complete Haute Collection'
                      : filters.category.replace('-', ' ')}
                  </h2>
                  <p className="text-xs text-neutral-500 font-light mt-1">
                    Showing {filteredProducts.length} certified creations with real-time stock allocation
                  </p>
                </div>
              </div>

              {/* Grid or Empty Filter State */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-[#E8E2D6] p-8 space-y-4 shadow-xs">
                  <div className="w-14 h-14 rounded-full bg-[#FAF7F0] border border-[#E0D7C6] flex items-center justify-center mx-auto text-neutral-400">
                    <PackageSearch className="w-7 h-7 text-[#B87333]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-serif font-medium text-neutral-900">No creations match the selected criteria</h3>
                    <p className="text-xs text-neutral-500 max-w-sm mx-auto font-light">
                      Try broadening your filters or clearing material and occasion constraints.
                    </p>
                  </div>
                  <button
                    id="btn-reset-filters-empty"
                    onClick={resetFilters}
                    className="px-6 py-2.5 bg-[#1C1B1F] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-black transition-colors inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Filters</span>
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {activeView === 'product-detail' && <ProductDetailView />}
        {activeView === 'checkout' && <CheckoutPage />}
        {activeView === 'order-confirmation' && <OrderConfirmation />}
        {activeView === 'dashboard' && <UserDashboard />}
      </main>

      <Footer />

      {/* Global Modals and Overlay Panels */}
      <CartDrawer />
      <QuickViewModal />
      <GoogleAuthModal />
      <AIStylistModal />
      <VoiceAssistantModal />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <MainContent />
    </StoreProvider>
  );
}
