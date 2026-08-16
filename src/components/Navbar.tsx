import React, { useState, useRef, useEffect } from 'react';
import { 
  ShoppingBag, 
  Heart, 
  User as UserIcon, 
  Sparkles, 
  Search, 
  X, 
  Menu, 
  ChevronDown, 
  ShieldCheck, 
  ArrowRight,
  LogOut,
  Package,
  Sliders,
  Mic
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES_CONFIG } from '../data/products';
import { ProductCategory } from '../types';

export const Navbar: React.FC = () => {
  const {
    user,
    cart,
    filters,
    setFilters,
    activeView,
    setActiveView,
    setIsCartOpen,
    setIsAuthModalOpen,
    setIsStylistModalOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    logout,
    products,
    setSelectedProduct,
    setIsVoiceAssistantOpen
  } = useStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = user?.wishlist?.length || 0;

  // Search filter results
  const searchResults = searchQuery.trim()
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.material.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.occasion.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 5)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleCategoryClick = (catId: ProductCategory) => {
    setFilters(prev => ({ ...prev, category: catId, subCategory: 'all' }));
    setActiveView('shop');
    setIsMobileMenuOpen(false);
    setTimeout(() => {
      document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectSearchResult = (prod: any) => {
    setSelectedProduct(prod);
    setActiveView('product-detail');
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#E8E2D6] transition-all">
      {/* Top Banner */}
      <div className="bg-[#1C1B1F] text-[#F3EFE6] text-xs py-1.5 px-4 text-center tracking-wider font-light flex items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-[#E8D5B5]" />
          COMPLIMENTARY WORLDWIDE EXPRESS ON ORDERS OVER $200
        </span>
        <span className="hidden md:inline text-neutral-400">|</span>
        <span className="hidden md:inline text-neutral-300">
          White-Glove Delivery & Complimentary Return Pickup
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Mobile Menu & Desktop Categories */}
          <div className="flex items-center gap-6">
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-neutral-800 hover:text-black focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <nav className="hidden lg:flex items-center gap-8 text-sm tracking-widest uppercase font-medium text-neutral-700">
              {CATEGORIES_CONFIG.map(cat => {
                const isActive = filters.category === cat.id && activeView === 'shop';
                return (
                  <button
                    key={cat.id}
                    id={`nav-cat-${cat.id}`}
                    onClick={() => handleCategoryClick(cat.id as ProductCategory)}
                    className={`relative py-2 transition-colors hover:text-black cursor-pointer ${
                      isActive ? 'text-black font-semibold' : 'text-neutral-600'
                    }`}
                  >
                    {cat.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1C1B1F] rounded-full" />
                    )}
                  </button>
                );
              })}

              <button
                id="btn-nav-ai-stylist"
                onClick={() => setIsStylistModalOpen(true)}
                className="flex items-center gap-1.5 text-xs tracking-wider px-3 py-1.5 rounded-full bg-[#EFE9DD] hover:bg-[#E5DDCB] text-[#54412B] font-semibold border border-[#DCD0BE] transition-all shadow-xs hover:shadow-sm cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
                <span>AI STYLIST</span>
              </button>

              <button
                id="btn-nav-voice-order"
                onClick={() => setIsVoiceAssistantOpen(true)}
                className="flex items-center gap-1.5 text-xs tracking-wider px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold border border-rose-200 transition-all shadow-xs hover:shadow-sm cursor-pointer"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>VOICE ORDER</span>
              </button>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex-1 lg:flex-none text-center">
            <button
              id="brand-logo-button"
              onClick={() => {
                setFilters(prev => ({ ...prev, category: 'all' }));
                setActiveView('shop');
              }}
              className="inline-block group focus:outline-none cursor-pointer"
            >
              <h1 className="text-3xl sm:text-4xl font-serif tracking-[0.22em] font-semibold text-[#1C1B1F] group-hover:opacity-85 transition-opacity">
                AURA
              </h1>
              <span className="block text-[9px] tracking-[0.35em] text-[#8C7A6B] -mt-1 font-sans uppercase">
                HAUTE ATELIER
              </span>
            </button>
          </div>

          {/* Right: Actions (Search, Wishlist, User Profile, Cart) */}
          <div className="flex items-center gap-3 sm:gap-4">
            
            {/* Search Button */}
            <div className="relative">
              <button
                id="btn-open-search"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-neutral-700 hover:text-black transition-colors rounded-full hover:bg-neutral-100 cursor-pointer"
                aria-label="Search collection"
                title="Search (⌘K)"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Button */}
            <button
              id="btn-nav-wishlist"
              onClick={() => {
                if (!user) {
                  setIsAuthModalOpen(true);
                } else {
                  setActiveView('dashboard');
                }
              }}
              className="relative p-2 text-neutral-700 hover:text-black transition-colors rounded-full hover:bg-neutral-100 cursor-pointer"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#B85C4B] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* User Account / Google Sign-In */}
            <div className="relative" ref={userMenuRef}>
              {user ? (
                <button
                  id="btn-user-profile-menu"
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full hover:bg-[#EFEAE1] transition-all border border-[#E0D9CC] cursor-pointer"
                  title={user.name}
                >
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-7 h-7 rounded-full object-cover border border-white"
                    referrerPolicy="no-referrer"
                  />
                  <span className="hidden sm:inline text-xs font-medium text-neutral-800 max-w-[100px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500 hidden sm:inline" />
                </button>
              ) : (
                <button
                  id="btn-open-google-login"
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#1C1B1F] text-white hover:bg-black transition-all shadow-xs cursor-pointer"
                >
                  <UserIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              )}

              {/* User Dropdown Menu */}
              {isUserMenuOpen && user && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#E8E2D6] py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-4 py-3 border-b border-neutral-100 bg-[#FAF9F6]">
                    <p className="text-xs text-neutral-500">Signed in as</p>
                    <p className="text-sm font-semibold text-neutral-900 truncate">{user.name}</p>
                    <p className="text-xs text-neutral-500 truncate">{user.email}</p>
                  </div>

                  <div className="py-1">
                    <button
                      id="menu-item-dashboard"
                      onClick={() => {
                        setActiveView('dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-neutral-700 hover:bg-neutral-50 flex items-center gap-2.5"
                    >
                      <UserIcon className="w-4 h-4 text-neutral-400" />
                      <span>My Profile & Preferences</span>
                    </button>
                    <button
                      id="menu-item-orders"
                      onClick={() => {
                        setActiveView('dashboard');
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-neutral-700 hover:bg-neutral-50 flex items-center gap-2.5"
                    >
                      <Package className="w-4 h-4 text-neutral-400" />
                      <span>Order History & Tracking</span>
                    </button>
                    <button
                      id="menu-item-stylist"
                      onClick={() => {
                        setIsStylistModalOpen(true);
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-neutral-700 hover:bg-neutral-50 flex items-center gap-2.5"
                    >
                      <Sparkles className="w-4 h-4 text-[#B87333]" />
                      <span>AI Personal Stylist</span>
                    </button>
                  </div>

                  <div className="border-t border-neutral-100 pt-1">
                    <button
                      id="btn-logout"
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2.5"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Shopping Cart Trigger */}
            <button
              id="btn-open-cart-drawer"
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 bg-[#1C1B1F] text-white hover:bg-neutral-800 transition-colors rounded-full shadow-sm flex items-center justify-center cursor-pointer"
              aria-label="View shopping bag"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#B87333] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Live Search Overlay */}
      {isSearchOpen && (
        <div className="border-t border-[#E8E2D6] bg-white px-4 py-4 shadow-lg transition-all animate-in fade-in slide-in-from-top-1">
          <div className="max-w-4xl mx-auto">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-neutral-400 absolute left-3.5" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by product, material (e.g. Mulberry Silk, Italian Leather), or occasion..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#FAF9F6] border border-[#E8E2D6] text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1C1B1F]/20"
              />
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery('');
                }}
                className="absolute right-3 text-neutral-400 hover:text-neutral-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Live Search Results */}
            {searchQuery && (
              <div className="mt-3 divide-y divide-neutral-100 max-h-80 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map(prod => (
                    <button
                      key={prod.id}
                      onClick={() => handleSelectSearchResult(prod)}
                      className="w-full text-left py-2.5 px-2 hover:bg-[#FAF9F6] rounded-lg flex items-center gap-4 transition-colors"
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name}
                        className="w-12 h-14 object-cover rounded-md bg-neutral-100"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-neutral-900">{prod.name}</h4>
                        <div className="flex items-center gap-3 text-xs text-neutral-500 mt-0.5">
                          <span className="capitalize">{prod.category.replace('-', ' ')}</span>
                          <span>•</span>
                          <span>{prod.material.split(';')[0]}</span>
                          <span>•</span>
                          <span className="font-semibold text-neutral-900">${prod.price}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400" />
                    </button>
                  ))
                ) : (
                  <p className="text-xs text-neutral-500 py-4 text-center">
                    No atelier pieces matching "{searchQuery}". Try searching for Silk, Leather, or Gala.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E8E2D6] bg-[#FAF9F6] px-6 py-6 space-y-4 shadow-xl">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-2">Categories</p>
            {CATEGORIES_CONFIG.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id as ProductCategory)}
                className={`w-full text-left py-2.5 text-base font-medium flex items-center justify-between ${
                  filters.category === cat.id ? 'text-black font-bold' : 'text-neutral-700'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded-full">{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E8E2D6] space-y-2">
            <button
              onClick={() => {
                setIsStylistModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 px-4 rounded-xl bg-[#EFE9DD] text-[#54412B] font-semibold text-sm flex items-center justify-center gap-2 border border-[#DCD0BE]"
            >
              <Sparkles className="w-4 h-4 text-[#B87333]" />
              <span>Consult AI Personal Stylist</span>
            </button>

            <button
              onClick={() => {
                setIsVoiceAssistantOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="w-full py-3 px-4 rounded-xl bg-rose-50 text-rose-700 font-semibold text-sm flex items-center justify-center gap-2 border border-rose-200"
            >
              <Mic className="w-4 h-4" />
              <span>Voice Order Assistant</span>
            </button>

            {user ? (
              <button
                onClick={() => {
                  setActiveView('dashboard');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-3 px-4 rounded-xl bg-white border border-[#E8E2D6] text-neutral-900 font-medium text-sm flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>My Profile & Orders</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsAuthModalOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-3 px-4 rounded-xl bg-[#1C1B1F] text-white font-medium text-sm flex items-center justify-center gap-2"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign in with Google</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
