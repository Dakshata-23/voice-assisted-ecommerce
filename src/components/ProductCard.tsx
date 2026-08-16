import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Check, AlertCircle, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  isPersonalizedPick?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, isPersonalizedPick }) => {
  const {
    user,
    toggleWishlist,
    setSelectedProduct,
    setQuickViewProduct,
    setActiveView,
    addToCart,
    recordProductView,
    getAvailableStock
  } = useStore();

  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '');
  const [isHovered, setIsHovered] = useState(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Active color-mapped image array
  const displayImages = (product.colorImages && selectedColor && product.colorImages[selectedColor]?.length)
    ? product.colorImages[selectedColor]
    : product.images;

  const isWishlisted = user?.wishlist?.includes(product.id) || false;

  // Compute total available stock for current selected color
  const stockForSelected = getAvailableStock(product.id, selectedColor, selectedSize);

  // Compute overall stock for product
  const totalProductStock: number = (Object.values(product.inventory) as number[]).reduce((a, b) => a + b, 0);

  const handleCardClick = () => {
    recordProductView(product);
    setSelectedProduct(product);
    setActiveView('product-detail');
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = addToCart(product, selectedColor, selectedSize, 1);
    if (success) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1800);
      setIsQuickAddOpen(false);
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    recordProductView(product);
    setQuickViewProduct(product);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-[#E8E2D6] hover:border-[#C4B7A6] shadow-xs hover:shadow-lg transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsQuickAddOpen(false);
      }}
    >
      {/* Top Image Container */}
      <div 
        onClick={handleCardClick}
        className="relative w-full aspect-[3/4] bg-[#F5F2EC] overflow-hidden cursor-pointer"
      >
        {/* Front Studio View (Same Product & Color) */}
        <img
          src={displayImages[0] || product.images[0]}
          alt={`${product.name} - ${selectedColor} Front View`}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
            isHovered && (displayImages[1] || product.images[1]) ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
          }`}
          referrerPolicy="no-referrer"
        />

        {/* Zoomed / Detail Craftsmanship View (Same Product & Color) */}
        {(displayImages[1] || product.images[1]) && (
          <img
            src={displayImages[1] || product.images[1]}
            alt={`${product.name} - ${selectedColor} Detail Zoom View`}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered ? 'opacity-100 scale-108' : 'opacity-0 scale-100'
            }`}
            referrerPolicy="no-referrer"
          />
        )}

        {/* Hover View Badge */}
        <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
          <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[9px] font-medium text-white/90 uppercase tracking-wider">
            Detail View
          </span>
        </div>

        {/* Real-time Inventory & Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {totalProductStock === 0 ? (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-neutral-900 text-white shadow-xs">
              Sold Out
            </span>
          ) : totalProductStock <= 4 ? (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#B85C4B] text-white shadow-xs flex items-center gap-1 animate-pulse">
              <AlertCircle className="w-3 h-3" />
              Only {totalProductStock} Left
            </span>
          ) : product.isNewArrival ? (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#1C1B1F] text-white shadow-xs">
              New Arrival
            </span>
          ) : product.isBestSeller ? (
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#D4AF37] text-neutral-950 shadow-xs">
              Atelier Icon
            </span>
          ) : null}

          {isPersonalizedPick && (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-semibold uppercase tracking-wide bg-[#FAF7F0] text-[#6B5740] border border-[#DDD3C0] flex items-center gap-1 shadow-2xs">
              <Sparkles className="w-2.5 h-2.5 text-[#B87333]" />
              AI Match
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          id={`btn-wishlist-${product.id}`}
          onClick={handleWishlistToggle}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all shadow-xs z-10 ${
            isWishlisted
              ? 'bg-[#B85C4B] text-white'
              : 'bg-white/80 hover:bg-white text-neutral-700 hover:text-black'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Floating Quick Action Overlay on Desktop */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
          <button
            id={`btn-quick-view-${product.id}`}
            onClick={handleQuickView}
            className="flex-1 py-2.5 bg-white/95 hover:bg-white text-neutral-900 rounded-lg text-xs font-semibold tracking-wider uppercase backdrop-blur-sm border border-[#E0D7C6] shadow-md flex items-center justify-center gap-1.5 transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Quick View</span>
          </button>

          <button
            id={`btn-quick-add-toggle-${product.id}`}
            onClick={e => {
              e.stopPropagation();
              setIsQuickAddOpen(!isQuickAddOpen);
            }}
            disabled={totalProductStock === 0}
            className="p-2.5 bg-[#1C1B1F] hover:bg-black text-white rounded-lg shadow-md transition-colors disabled:bg-neutral-400 disabled:cursor-not-allowed"
            title="Select size and add to bag"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Size/Color Flyout Selector */}
        {isQuickAddOpen && (
          <div 
            onClick={e => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 bg-white/98 backdrop-blur-md p-4 border-t border-[#E8E2D6] shadow-xl z-20 animate-in slide-in-from-bottom-2 duration-200"
          >
            <div className="space-y-3">
              {/* Color Select */}
              <div>
                <p className="text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                  Color: <span className="text-neutral-900 font-semibold">{selectedColor}</span>
                </p>
                <div className="flex gap-2 mt-1">
                  {product.colors.map(c => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-5 h-5 rounded-full border transition-all ${
                        selectedColor === c.name ? 'ring-2 ring-neutral-900 scale-110' : 'border-neutral-300 opacity-80'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Select */}
              <div>
                <div className="flex justify-between items-center text-[10px] uppercase font-bold text-neutral-500 tracking-wider">
                  <span>Size:</span>
                  <span className={stockForSelected <= 2 ? 'text-amber-700 font-semibold' : 'text-neutral-500'}>
                    {stockForSelected > 0 ? `${stockForSelected} in stock` : 'Out of stock'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {product.sizes.map(size => {
                    const sizeStock = getAvailableStock(product.id, selectedColor, size);
                    const isAvailable = sizeStock > 0;
                    return (
                      <button
                        key={size}
                        disabled={!isAvailable}
                        onClick={() => setSelectedSize(size)}
                        className={`text-xs px-2.5 py-1 rounded border font-medium transition-all ${
                          selectedSize === size
                            ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                            : isAvailable
                            ? 'bg-white text-neutral-800 border-neutral-200 hover:border-neutral-400'
                            : 'bg-neutral-100 text-neutral-400 border-neutral-100 line-through cursor-not-allowed'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Confirm Add Button */}
              <button
                id={`btn-confirm-quick-add-${product.id}`}
                onClick={handleQuickAdd}
                disabled={stockForSelected === 0}
                className="w-full py-2 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold rounded-lg tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 disabled:bg-neutral-300"
              >
                {justAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Added to Bag</span>
                  </>
                ) : stockForSelected > 0 ? (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add to Bag • ${product.price}</span>
                  </>
                ) : (
                  <span>Selected Option Out of Stock</span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 cursor-pointer" onClick={handleCardClick}>
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px] text-neutral-500 font-light">
            <span>{product.material.split(';')[0].split(',')[0]}</span>
            <span className="text-[#8C7A6B] font-medium">{product.occasion}</span>
          </div>

          <h3 className="text-sm sm:text-base font-serif font-medium text-neutral-900 group-hover:text-black line-clamp-1">
            {product.name}
          </h3>
        </div>

        {/* Color Swatches and Pricing */}
        <div className="pt-2 border-t border-[#F0EAE1] flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {product.colors.map(color => (
              <button
                key={color.name}
                onClick={e => {
                  e.stopPropagation();
                  setSelectedColor(color.name);
                }}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  selectedColor === color.name
                    ? 'ring-1.5 ring-neutral-900 scale-125'
                    : 'border-neutral-300 hover:scale-110'
                }`}
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            <span className="text-[10px] text-neutral-400 ml-1">{product.colors.length} colors</span>
          </div>

          <div className="flex items-baseline gap-2">
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-sm sm:text-base font-semibold text-neutral-900">
              ${product.price}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
