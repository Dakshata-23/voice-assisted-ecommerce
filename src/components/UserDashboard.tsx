import React, { useState } from 'react';
import { 
  User as UserIcon, 
  Package, 
  Heart, 
  SlidersHorizontal, 
  MapPin, 
  History, 
  Sparkles, 
  Truck, 
  Check, 
  Plus, 
  Trash2, 
  Edit3, 
  LogOut,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OCCASIONS_LIST, MATERIALS_LIST } from '../data/products';
import { ProductOccasion, Address } from '../types';
import { ProductCard } from './ProductCard';

export const UserDashboard: React.FC = () => {
  const {
    user,
    orders,
    products,
    updateUserPreferences,
    logout,
    setIsAuthModalOpen,
    setActiveView,
    setSelectedProduct,
    addToCart,
    toggleWishlist,
    setCurrentOrder
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'preferences' | 'wishlist' | 'addresses' | 'history'>('orders');
  const [prefSaveSuccess, setPrefSaveSuccess] = useState(false);

  // If user is not logged in
  if (!user) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#FAF7F0] border border-[#E0D7C6] flex items-center justify-center mx-auto text-neutral-400">
          <UserIcon className="w-8 h-8 text-[#B87333]" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-serif font-medium text-neutral-900">
            Sign In to Access Your Atelier Dashboard
          </h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto font-light">
            Manage your style preferences, track real-time orders, manage addresses, and access AI-curated wardrobe recommendations.
          </p>
        </div>
        <button
          id="btn-dashboard-sign-in"
          onClick={() => setIsAuthModalOpen(true)}
          className="px-8 py-3.5 bg-[#1C1B1F] text-white hover:bg-black text-xs font-semibold tracking-widest uppercase rounded-full shadow-md transition-all inline-flex items-center gap-2"
        >
          <UserIcon className="w-4 h-4" />
          <span>Sign In with Google</span>
        </button>
      </div>
    );
  }

  // Wishlist products
  const wishlistedProducts = products.filter(p => user?.wishlist?.includes(p.id));

  // Browsing history products
  const historyProducts = (user?.browsingHistory || [])
    .map(hist => products.find(p => p.id === hist.productId))
    .filter(Boolean) as typeof products;

  // Preferences form state
  const [prefOccasions, setPrefOccasions] = useState<ProductOccasion[]>(user?.preferences?.favoriteOccasions || ['Cocktail & Gala', 'Daily Elegance']);
  const [prefMaterials, setPrefMaterials] = useState<string[]>(user?.preferences?.favoriteMaterials || ['Italian Mulberry Silk', 'Virgin Wool']);
  const [prefSize, setPrefSize] = useState<string>(user?.preferences?.preferredSize || user?.preferences?.preferredSizes?.apparel || 'S');
  const [prefShoeSize, setPrefShoeSize] = useState<string>(user?.preferences?.preferredShoeSize || user?.preferences?.preferredSizes?.footwear || 'EU 38');
  const [prefPalette, setPrefPalette] = useState<string[]>(user?.preferences?.colorPalette || user?.preferences?.favoriteColors || ['Champagne Gold', 'Noir Black']);

  const handleSavePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserPreferences({
      favoriteOccasions: prefOccasions,
      favoriteMaterials: prefMaterials,
      preferredSize: prefSize,
      preferredShoeSize: prefShoeSize,
      colorPalette: prefPalette
    });
    setPrefSaveSuccess(true);
    setTimeout(() => setPrefSaveSuccess(false), 2500);
  };

  const togglePrefOccasion = (occ: ProductOccasion) => {
    setPrefOccasions(prev =>
      prev.includes(occ) ? prev.filter(o => o !== occ) : [...prev, occ]
    );
  };

  const togglePrefMaterial = (mat: string) => {
    setPrefMaterials(prev =>
      prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* User Banner Header */}
      <div className="bg-[#FAF9F6] border border-[#E8E2D6] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4 sm:gap-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow-md"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-serif font-medium text-neutral-900">
                {user.name}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-[#EAE2D2] text-[#664C2E] border border-[#DDD3C0]">
                Atelier VIP
              </span>
            </div>
            <p className="text-xs text-neutral-500">{user.email}</p>
            <p className="text-[11px] text-[#8C7A6B]">
              Member since {new Date(user.createdAt || user.joinedDate || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Quick Account Metrics */}
        <div className="flex items-center gap-6 sm:gap-8 border-t md:border-t-0 md:border-l border-[#E8E2D6] pt-4 md:pt-0 md:pl-8 text-xs text-neutral-600">
          <div className="text-center">
            <span className="block text-xl font-serif font-bold text-neutral-900">{orders.length}</span>
            <span className="text-[11px] text-neutral-500">Orders Placed</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-serif font-bold text-neutral-900">{wishlistedProducts.length}</span>
            <span className="text-[11px] text-neutral-500">Saved Pieces</span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-serif font-bold text-[#B87333]">380</span>
            <span className="text-[11px] text-neutral-500">Atelier Points</span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-[#E8E2D6] flex gap-2 sm:gap-8 overflow-x-auto scrollbar-none">
        <button
          id="tab-dashboard-orders"
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'orders'
              ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Orders & Tracking ({orders.length})</span>
        </button>

        <button
          id="tab-dashboard-preferences"
          onClick={() => setActiveTab('preferences')}
          className={`pb-3 px-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'preferences'
              ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Style Profile & AI Sync</span>
        </button>

        <button
          id="tab-dashboard-wishlist"
          onClick={() => setActiveTab('wishlist')}
          className={`pb-3 px-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'wishlist'
              ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Wishlist ({wishlistedProducts.length})</span>
        </button>

        <button
          id="tab-dashboard-addresses"
          onClick={() => setActiveTab('addresses')}
          className={`pb-3 px-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'addresses'
              ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Saved Addresses</span>
        </button>

        <button
          id="tab-dashboard-history"
          onClick={() => setActiveTab('history')}
          className={`pb-3 px-2 text-xs sm:text-sm font-semibold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center gap-2 ${
            activeTab === 'history'
              ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Browsing History</span>
        </button>
      </div>

      {/* Tab 1: Orders & Real-time Tracking */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="text-center py-16 p-6 rounded-2xl bg-[#FAF9F6] border border-[#E8E2D6] space-y-3">
              <Package className="w-10 h-10 text-neutral-400 mx-auto" />
              <h3 className="text-base font-serif font-medium text-neutral-900">No Orders Placed Yet</h3>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto font-light">
                Discover our latest silk gowns, cashmere blazers, and luxury footwear to begin your collection.
              </p>
              <button
                onClick={() => setActiveView('shop')}
                className="mt-2 px-6 py-2.5 bg-[#1C1B1F] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-black"
              >
                Explore Catalog
              </button>
            </div>
          ) : (
            orders.map(order => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[#E8E2D6] shadow-xs overflow-hidden"
              >
                {/* Order Top Bar */}
                <div className="p-5 bg-[#FAF9F6] border-b border-[#E8E2D6] flex flex-wrap items-center justify-between gap-4 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Order Reference</span>
                    <p className="font-mono font-bold text-neutral-900">{order.orderNumber || order.id}</p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Date Placed</span>
                    <p className="text-neutral-700">{new Date(order.createdAt || order.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Total Paid</span>
                    <p className="font-semibold text-neutral-900">${order.total.toFixed(2)}</p>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Live Status</span>
                    <span className="inline-block px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {order.status}
                    </span>
                  </div>

                  <div>
                    <button
                      onClick={() => {
                        setCurrentOrder(order);
                        setActiveView('order-confirmation');
                      }}
                      className="px-4 py-2 bg-white hover:bg-neutral-50 text-neutral-900 border border-[#E0D7C6] rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 shadow-2xs"
                    >
                      <span>Full Tracking Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Items in this Order */}
                <div className="p-5 divide-y divide-[#F0EAE1]">
                  {order.items.map(item => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-14 h-16 object-cover rounded-lg bg-neutral-100 border border-[#E8E2D6]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-0.5 text-xs">
                          <h4 className="font-serif font-medium text-neutral-900 text-sm">{item.product.name}</h4>
                          <p className="text-neutral-500">
                            Color: {item.selectedColor} • Size: {item.selectedSize} • Qty: {item.quantity}
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-semibold text-neutral-900">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Style Profile & AI Sync */}
      {activeTab === 'preferences' && (
        <form onSubmit={handleSavePreferences} className="space-y-8 bg-white p-6 sm:p-8 rounded-2xl border border-[#E8E2D6] shadow-xs">
          
          <div className="space-y-1 border-b border-[#E8E2D6] pb-4">
            <h3 className="text-lg font-serif font-medium text-neutral-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#B87333]" />
              <span>Personalized AI Capsule & Aesthetic Profile</span>
            </h3>
            <p className="text-xs text-neutral-500 font-light">
              Customize your fabric preferences and event styles. The AI Stylist model uses these signals to craft tailored recommendations specifically for your silhouette.
            </p>
          </div>

          {/* Sizing Preferences */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-900">
                Preferred Apparel Size
              </label>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL'].map(sz => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPrefSize(sz)}
                    className={`px-4 py-2 rounded-lg border text-xs font-semibold transition-all ${
                      prefSize === sz
                        ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                        : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-900">
                Preferred Footwear Size (EU)
              </label>
              <div className="flex flex-wrap gap-2">
                {['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40'].map(sz => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPrefShoeSize(sz)}
                    className={`px-4 py-2 rounded-lg border text-xs font-semibold transition-all ${
                      prefShoeSize === sz
                        ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                        : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Occasion Interests */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Occasions You Dress For Most Frequently
            </label>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS_LIST.map(occ => {
                const isSelected = prefOccasions.includes(occ);
                return (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => togglePrefOccasion(occ)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                        : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-black'
                    }`}
                  >
                    {occ}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fabric Craftsmanship Affinities */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-900">
              Favorite Luxury Materials
            </label>
            <div className="flex flex-wrap gap-2">
              {MATERIALS_LIST.map(mat => {
                const isSelected = prefMaterials.includes(mat);
                return (
                  <button
                    key={mat}
                    type="button"
                    onClick={() => togglePrefMaterial(mat)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                        : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-black'
                    }`}
                  >
                    {mat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex items-center gap-4 pt-4 border-t border-[#E8E2D6]">
            <button
              id="btn-save-style-preferences"
              type="submit"
              className="px-6 py-3 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Save & Update AI Capsule Profile</span>
            </button>

            {prefSaveSuccess && (
              <span className="text-xs text-emerald-700 font-medium animate-in fade-in">
                Preferences saved and synchronized with AI Stylist!
              </span>
            )}
          </div>

        </form>
      )}

      {/* Tab 3: Wishlist */}
      {activeTab === 'wishlist' && (
        <div className="space-y-6">
          {wishlistedProducts.length === 0 ? (
            <div className="text-center py-16 p-6 rounded-2xl bg-[#FAF9F6] border border-[#E8E2D6] space-y-3">
              <Heart className="w-10 h-10 text-neutral-400 mx-auto" />
              <h3 className="text-base font-serif font-medium text-neutral-900">Your Wishlist is Empty</h3>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto font-light">
                Save your favorite atelier creations to keep track of their live stock and price updates.
              </p>
              <button
                onClick={() => setActiveView('shop')}
                className="mt-2 px-6 py-2.5 bg-[#1C1B1F] text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-black"
              >
                Browse Creations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {wishlistedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Saved Delivery Addresses */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {user.savedAddresses.map(addr => (
              <div
                key={addr.id}
                className="p-5 rounded-2xl bg-white border border-[#E8E2D6] shadow-xs space-y-3 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B87333] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {addr.isDefault ? 'Default Shipping Destination' : 'Alternative Destination'}
                  </span>
                </div>

                <div className="text-xs text-neutral-700 space-y-1">
                  <p className="font-semibold text-neutral-900 text-sm">{addr.fullName}</p>
                  <p>{addr.street} {addr.apartment ? `, ${addr.apartment}` : ''}</p>
                  <p>{addr.city}, {addr.state} {addr.zipCode}</p>
                  <p>{addr.country}</p>
                  <p className="text-neutral-500 pt-1">Tel: {addr.phone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Browsing History */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          {historyProducts.length === 0 ? (
            <div className="text-center py-16 p-6 rounded-2xl bg-[#FAF9F6] border border-[#E8E2D6] space-y-3">
              <History className="w-10 h-10 text-neutral-400 mx-auto" />
              <h3 className="text-base font-serif font-medium text-neutral-900">No History Recorded</h3>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto font-light">
                As you explore our silk apparel, leather footwear, and accessories, your viewed items will appear here for fast retrieval.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {historyProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};
