import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  ShoppingBag, 
  Check, 
  AlertCircle, 
  Sparkles, 
  ArrowLeft, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Star,
  Info,
  Layers,
  Ruler,
  Share2
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    setActiveView,
    addToCart,
    toggleWishlist,
    user,
    products,
    getAvailableStock,
    setIsStylistModalOpen,
    selectedVariantData,
    setSelectedVariantData
  } = useStore();

  if (!selectedProduct) {
    return (
      <div className="py-20 text-center">
        <p className="text-neutral-500 mb-4">No product selected.</p>
        <button
          onClick={() => setActiveView('shop')}
          className="px-6 py-2.5 bg-[#1C1B1F] text-white rounded-lg text-xs uppercase tracking-wider"
        >
          Return to Catalog
        </button>
      </div>
    );
  }

  const [selectedColor, setSelectedColor] = useState(selectedVariantData?.color || selectedProduct.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(selectedVariantData?.size || selectedProduct.sizes[0] || '');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'craftsmanship' | 'care' | 'reviews'>('details');

  // Reset variant selections when selected product changes
  useEffect(() => {
    if (selectedProduct) {
      setSelectedColor(selectedVariantData?.color || selectedProduct.colors[0]?.name || '');
      setSelectedSize(selectedVariantData?.size || selectedProduct.sizes[0] || '');
      setSelectedImageIndex(0);
      setQuantity(1);
    }
  }, [selectedProduct?.id, selectedVariantData]);

  // Derive active gallery images based on selected color
  const activeImages = (selectedProduct.colorImages && selectedColor && selectedProduct.colorImages[selectedColor]?.length)
    ? selectedProduct.colorImages[selectedColor]
    : selectedProduct.images;

  const handleColorChange = (newColor: string) => {
    setSelectedColor(newColor);
    setSelectedImageIndex(0);
  };

  const isWishlisted = user?.wishlist?.includes(selectedProduct.id) || false;
  const stock = getAvailableStock(selectedProduct.id, selectedColor, selectedSize);

  useEffect(() => {
    // Reset quantity if stock drops below current quantity
    if (quantity > stock && stock > 0) {
      setQuantity(stock);
    }
  }, [stock]);

  // Find complementary pairing products
  const pairings = products
    .filter(p => p.id !== selectedProduct.id && (p.category !== selectedProduct.category || p.occasion === selectedProduct.occasion))
    .slice(0, 3);

  const handleAddToCart = () => {
    if (stock <= 0) return;
    const success = addToCart(selectedProduct, selectedColor, selectedSize, quantity);
    if (success) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back Button & Breadcrumb */}
      <div className="flex items-center justify-between text-xs text-neutral-500">
        <button
          id="btn-back-to-shop"
          onClick={() => setActiveView('shop')}
          className="flex items-center gap-1.5 text-neutral-800 hover:text-black font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </button>

        <div className="hidden sm:flex items-center gap-2">
          <span>AURA Haute Atelier</span>
          <span>/</span>
          <span className="capitalize">{selectedProduct.category.replace('-', ' ')}</span>
          <span>/</span>
          <span className="text-neutral-900 font-medium">{selectedProduct.name}</span>
        </div>
      </div>

      {/* Main Product Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        
        {/* Left: Interactive Image Gallery (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Hero Main Image */}
          <div className="relative aspect-[3/4] bg-[#F5F2EC] rounded-2xl overflow-hidden border border-[#E8E2D6] shadow-sm">
            <img
              src={activeImages[selectedImageIndex] || activeImages[0]}
              alt={`${selectedProduct.name} - ${selectedColor}`}
              className="w-full h-full object-cover object-center transition-all duration-300"
              referrerPolicy="no-referrer"
            />

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {stock === 0 ? (
                <span className="px-3 py-1 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider rounded-md shadow-sm">
                  Sold Out in this Selection
                </span>
              ) : stock <= 3 ? (
                <span className="px-3 py-1 bg-[#B85C4B] text-white text-xs font-bold uppercase tracking-wider rounded-md shadow-sm flex items-center gap-1.5 animate-pulse">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Only {stock} Items Left in Atelier Reserve
                </span>
              ) : (
                <span className="px-3 py-1 bg-[#1C1B1F] text-white text-xs font-semibold uppercase tracking-wider rounded-md shadow-sm">
                  In Stock • Ready to Dispatch
                </span>
              )}
            </div>

            {/* Wishlist Floating Button */}
            <button
              id="btn-detail-wishlist"
              onClick={() => toggleWishlist(selectedProduct.id)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md shadow-md transition-all ${
                isWishlisted
                  ? 'bg-[#B85C4B] text-white'
                  : 'bg-white/85 hover:bg-white text-neutral-800'
              }`}
              aria-label="Save to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnail Strip with view labels */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {activeImages.map((img, idx) => {
              const viewLabels = ['Studio Front', 'Detail Zoom', 'Fabric & Cut', 'Angle View'];
              const label = viewLabels[idx] || `View ${idx + 1}`;
              return (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`group relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all text-left ${
                    selectedImageIndex === idx
                      ? 'border-[#1C1B1F] shadow-sm'
                      : 'border-[#E8E2D6] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${selectedProduct.name} - ${label}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-1.5 text-center">
                    <span className="text-[10px] font-medium text-white/95 truncate block">
                      {label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Purchasing Configuration & Craftsmanship Details (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="space-y-2 border-b border-[#E8E2D6] pb-6">
            <div className="flex items-center justify-between text-xs text-neutral-500">
              <span className="font-semibold uppercase tracking-widest text-[#B87333]">
                {selectedProduct.occasion}
              </span>
              <div className="flex items-center gap-1 text-amber-600 font-medium">
                <Star className="w-4 h-4 fill-current text-amber-500" />
                <span>{selectedProduct.rating}</span>
                <span className="text-neutral-400">({selectedProduct.reviewCount} reviews)</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#1C1B1F] leading-tight">
              {selectedProduct.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl font-semibold text-neutral-900">
                ${selectedProduct.price}
              </span>
              {selectedProduct.originalPrice && (
                <span className="text-base text-neutral-400 line-through">
                  ${selectedProduct.originalPrice}
                </span>
              )}
              <span className="text-xs text-emerald-800 font-medium bg-emerald-50 px-2 py-0.5 rounded">
                Tax calculated at checkout
              </span>
            </div>

            <p className="text-sm text-neutral-600 font-light leading-relaxed pt-2">
              {selectedProduct.description}
            </p>
          </div>

          {/* Color Selection */}
          <div className="space-y-2.5">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-neutral-900">
              <span>Color Shade</span>
              <span className="font-normal text-neutral-600">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-3">
              {selectedProduct.colors.map(color => (
                <button
                  key={color.name}
                  id={`btn-color-${color.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleColorChange(color.name)}
                  className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all ${
                    selectedColor === color.name
                      ? 'border-[#1C1B1F] scale-110 shadow-sm'
                      : 'border-transparent hover:scale-105'
                  }`}
                  title={color.name}
                >
                  <span
                    className="w-7 h-7 rounded-full border border-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection with Real-time Stock Display */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-900">
              <span>Select Size</span>
              <span className="text-[11px] font-normal text-neutral-500 flex items-center gap-1">
                <Ruler className="w-3.5 h-3.5" />
                Fit: {selectedProduct.fit}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {selectedProduct.sizes.map(size => {
                const sizeStock = getAvailableStock(selectedProduct.id, selectedColor, size);
                const isSelected = selectedSize === size;
                const isAvailable = sizeStock > 0;

                return (
                  <button
                    key={size}
                    id={`btn-size-${size.toLowerCase().replace(/\s+/g, '-')}`}
                    disabled={!isAvailable}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-lg border text-xs font-semibold transition-all flex flex-col items-center justify-center gap-0.5 ${
                      isSelected
                        ? 'bg-[#1C1B1F] text-white border-[#1C1B1F] shadow-sm'
                        : isAvailable
                        ? 'bg-white text-neutral-900 border-[#E0D7C6] hover:border-black'
                        : 'bg-neutral-100 text-neutral-400 border-neutral-200 line-through cursor-not-allowed opacity-60'
                    }`}
                  >
                    <span>{size}</span>
                    <span className={`text-[9px] font-normal ${isSelected ? 'text-neutral-300' : isAvailable ? 'text-neutral-500' : 'text-neutral-400'}`}>
                      {isAvailable ? (sizeStock <= 2 ? `${sizeStock} left` : 'In stock') : 'Sold out'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              
              {/* Quantity Selector */}
              <div className="flex items-center border border-[#E0D7C6] rounded-xl bg-white p-1">
                <button
                  id="btn-qty-decrease"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1 || stock === 0}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-600 hover:bg-neutral-100 disabled:opacity-40"
                >
                  -
                </button>
                <span className="w-10 text-center text-sm font-semibold text-neutral-900">
                  {quantity}
                </span>
                <button
                  id="btn-qty-increase"
                  onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                  disabled={quantity >= stock || stock === 0}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-neutral-600 hover:bg-neutral-100 disabled:opacity-40"
                >
                  +
                </button>
              </div>

              {/* Main Add To Bag Button */}
              <button
                id="btn-main-add-to-bag"
                onClick={handleAddToCart}
                disabled={stock === 0}
                className="flex-1 py-3.5 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold rounded-xl tracking-widest uppercase transition-all shadow-md flex items-center justify-center gap-2 disabled:bg-neutral-300 disabled:cursor-not-allowed"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Added to Shopping Bag</span>
                  </>
                ) : stock > 0 ? (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag • ${(selectedProduct.price * quantity).toFixed(2)}</span>
                  </>
                ) : (
                  <span>Item Currently Out of Stock</span>
                )}
              </button>
            </div>

            {/* AI Stylist Prompt */}
            <button
              id="btn-ask-stylist-this-item"
              onClick={() => setIsStylistModalOpen(true)}
              className="w-full py-2.5 rounded-xl bg-[#FAF7F0] hover:bg-[#F2ECE1] border border-[#E0D7C6] text-xs font-semibold text-[#54412B] flex items-center justify-center gap-2 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
              <span>Ask AI Stylist: What matches this piece?</span>
            </button>
          </div>

          {/* Complimentary Services */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#E8E2D6] text-center text-xs text-neutral-600">
            <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EBE4D8] space-y-1">
              <Truck className="w-4 h-4 text-[#B87333] mx-auto" />
              <p className="font-semibold text-neutral-900 text-[11px]">Express Courier</p>
              <p className="text-[10px] text-neutral-500">2-3 Business Days</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EBE4D8] space-y-1">
              <ShieldCheck className="w-4 h-4 text-[#B87333] mx-auto" />
              <p className="font-semibold text-neutral-900 text-[11px]">100% Authentic</p>
              <p className="text-[10px] text-neutral-500">Atelier Certified</p>
            </div>
            <div className="p-2.5 rounded-lg bg-[#FAF9F6] border border-[#EBE4D8] space-y-1">
              <RotateCcw className="w-4 h-4 text-[#B87333] mx-auto" />
              <p className="font-semibold text-neutral-900 text-[11px]">Easy Returns</p>
              <p className="text-[10px] text-neutral-500">30-Day Window</p>
            </div>
          </div>

        </div>
      </div>

      {/* Tabs: Detailed Craftsmanship & Fabric Breakdown */}
      <div className="border-t border-[#E8E2D6] pt-10 space-y-6">
        <div className="flex border-b border-[#E8E2D6] gap-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'details'
                ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
                : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Material & Craftsmanship
          </button>
          <button
            onClick={() => setActiveTab('care')}
            className={`pb-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'care'
                ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
                : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Care Instructions
          </button>
          <button
            onClick={() => setActiveTab('craftsmanship')}
            className={`pb-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
              activeTab === 'craftsmanship'
                ? 'border-b-2 border-[#1C1B1F] text-neutral-900'
                : 'text-neutral-400 hover:text-neutral-700'
            }`}
          >
            Artisan Story
          </button>
        </div>

        <div className="max-w-3xl text-sm text-neutral-700 space-y-4">
          {activeTab === 'details' && (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white border border-[#E0D7C6] space-y-2">
                <p className="font-semibold text-neutral-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#B87333]" />
                  <span>Certified Composition</span>
                </p>
                <p className="text-neutral-600">{selectedProduct.material}</p>
              </div>
              <p className="text-neutral-600 leading-relaxed font-light">
                Tailored according to rigorous European haute couture standards. Each seam is hand-finished to ensure lasting structural integrity without rigid tension against the skin.
              </p>
            </div>
          )}

          {activeTab === 'care' && (
            <div className="p-4 rounded-xl bg-white border border-[#E0D7C6] space-y-2">
              <p className="font-semibold text-neutral-900 flex items-center gap-2">
                <Info className="w-4 h-4 text-[#B87333]" />
                <span>Atelier Care Protocol</span>
              </p>
              <p className="text-neutral-600">{selectedProduct.careInstructions}</p>
            </div>
          )}

          {activeTab === 'craftsmanship' && (
            <div className="space-y-2">
              <p className="text-neutral-800 leading-relaxed font-serif text-base italic">
                "{selectedProduct.story}"
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Suggested Pairings & Capsule Styling */}
      {pairings.length > 0 && (
        <div className="border-t border-[#E8E2D6] pt-10 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B87333]">
                STYLIST CAPSULE
              </span>
              <h3 className="text-2xl font-serif font-medium text-neutral-900">
                Complete the Silhouette
              </h3>
            </div>
            <button
              onClick={() => setIsStylistModalOpen(true)}
              className="text-xs font-semibold uppercase tracking-wider text-neutral-800 hover:underline flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B87333]" />
              <span>Full Wardrobe Consultation</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {pairings.map(item => (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedProduct(item);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#E8E2D6] hover:border-black transition-all p-3 flex gap-4 items-center shadow-2xs hover:shadow-md"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-20 h-24 object-cover rounded-lg bg-neutral-100"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-semibold">
                    {item.category.replace('-', ' ')}
                  </span>
                  <h4 className="text-sm font-serif font-medium text-neutral-900 line-clamp-1 group-hover:text-black">
                    {item.name}
                  </h4>
                  <p className="text-xs font-semibold text-neutral-900">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
