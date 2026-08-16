import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, Heart, Check, Star, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    setSelectedProduct,
    setActiveView,
    addToCart,
    toggleWishlist,
    user,
    getAvailableStock
  } = useStore();

  if (!quickViewProduct) return null;

  const [selectedColor, setSelectedColor] = useState(quickViewProduct.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(quickViewProduct.sizes[0] || '');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(quickViewProduct.colors[0]?.name || '');
      setSelectedSize(quickViewProduct.sizes[0] || '');
      setSelectedImageIndex(0);
    }
  }, [quickViewProduct?.id]);

  // Active color-mapped image array
  const activeImages = (quickViewProduct.colorImages && selectedColor && quickViewProduct.colorImages[selectedColor]?.length)
    ? quickViewProduct.colorImages[selectedColor]
    : quickViewProduct.images;

  const handleColorChange = (newColor: string) => {
    setSelectedColor(newColor);
    setSelectedImageIndex(0);
  };

  const isWishlisted = user?.wishlist?.includes(quickViewProduct.id) || false;
  const stock = getAvailableStock(quickViewProduct.id, selectedColor, selectedSize);

  useEffect(() => {
    if (quantity > stock && stock > 0) {
      setQuantity(stock);
    }
  }, [stock]);

  const handleAddToCart = () => {
    if (stock <= 0) return;
    const success = addToCart(quickViewProduct, selectedColor, selectedSize, quantity);
    if (success) {
      setJustAdded(true);
      setTimeout(() => {
        setJustAdded(false);
        setQuickViewProduct(null);
      }, 1400);
    }
  };

  const handleFullProductView = () => {
    setSelectedProduct(quickViewProduct);
    setQuickViewProduct(null);
    setActiveView('product-detail');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div 
        className="relative bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden border border-[#E8E2D6] my-8 animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="btn-close-quick-view"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-neutral-700 hover:text-black transition-colors shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Column */}
          <div className="relative bg-[#FAF9F6] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E8E2D6]">
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-neutral-100 shadow-xs">
              <img
                src={activeImages[selectedImageIndex] || activeImages[0]}
                alt={`${quickViewProduct.name} - ${selectedColor}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />

              {/* Stock Status Badge */}
              <div className="absolute top-3 left-3">
                {stock <= 3 && stock > 0 ? (
                  <span className="px-2.5 py-1 bg-[#B85C4B] text-white text-[10px] font-bold uppercase rounded shadow-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    Only {stock} Left
                  </span>
                ) : stock === 0 ? (
                  <span className="px-2.5 py-1 bg-neutral-900 text-white text-[10px] font-bold uppercase rounded shadow-xs">
                    Sold Out
                  </span>
                ) : (
                  <span className="px-2.5 py-1 bg-[#1C1B1F] text-white text-[10px] font-semibold uppercase rounded shadow-xs">
                    In Stock
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 mt-4">
              {activeImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-14 h-16 rounded-md overflow-hidden border-2 transition-all ${
                    selectedImageIndex === idx ? 'border-black' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="font-semibold uppercase tracking-wider text-[#B87333]">
                  {quickViewProduct.occasion}
                </span>
                <div className="flex items-center gap-1 text-amber-600 font-medium">
                  <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
                  <span>{quickViewProduct.rating}</span>
                  <span className="text-neutral-400">({quickViewProduct.reviewCount})</span>
                </div>
              </div>

              <h3 className="text-2xl font-serif font-medium text-neutral-900">
                {quickViewProduct.name}
              </h3>

              <div className="flex items-baseline gap-3">
                <span className="text-xl font-semibold text-neutral-900">${quickViewProduct.price}</span>
                {quickViewProduct.originalPrice && (
                  <span className="text-sm text-neutral-400 line-through">
                    ${quickViewProduct.originalPrice}
                  </span>
                )}
              </div>

              <p className="text-xs text-neutral-600 font-light leading-relaxed line-clamp-3">
                {quickViewProduct.description}
              </p>

              {/* Material Craft */}
              <div className="text-xs text-neutral-600 p-2.5 rounded-lg bg-[#FAF9F6] border border-[#E8E2D6]">
                <span className="font-semibold text-neutral-900">Material: </span>
                <span>{quickViewProduct.material}</span>
              </div>

              {/* Color Picker */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-neutral-900">
                  <span>Color: {selectedColor}</span>
                </div>
                <div className="flex gap-2">
                  {quickViewProduct.colors.map(col => (
                    <button
                      key={col.name}
                      onClick={() => handleColorChange(col.name)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        selectedColor === col.name ? 'border-black scale-110' : 'border-transparent'
                      }`}
                      title={col.name}
                    >
                      <span className="w-5 h-5 rounded-full block border border-black/10 mx-auto" style={{ backgroundColor: col.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-neutral-900">
                  <span>Size</span>
                  <span className="text-[11px] font-normal text-neutral-500">
                    {stock > 0 ? `${stock} in stock` : 'Out of stock'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map(size => {
                    const sizeStock = getAvailableStock(quickViewProduct.id, selectedColor, size);
                    const isAvailable = sizeStock > 0;
                    return (
                      <button
                        key={size}
                        disabled={!isAvailable}
                        onClick={() => setSelectedSize(size)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                          selectedSize === size
                            ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                            : isAvailable
                            ? 'bg-white text-neutral-900 border-[#E0D7C6] hover:border-black'
                            : 'bg-neutral-100 text-neutral-400 line-through cursor-not-allowed'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-[#E8E2D6]">
              <div className="flex gap-3">
                <button
                  id="btn-quickview-add-to-bag"
                  onClick={handleAddToCart}
                  disabled={stock === 0}
                  className="flex-1 py-3 bg-[#1C1B1F] hover:bg-black text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 disabled:bg-neutral-300"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : stock > 0 ? (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag • ${quickViewProduct.price}</span>
                    </>
                  ) : (
                    <span>Out of Stock</span>
                  )}
                </button>

                <button
                  id="btn-quickview-wishlist"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`p-3 rounded-xl border transition-colors ${
                    isWishlisted
                      ? 'bg-[#B85C4B] text-white border-[#B85C4B]'
                      : 'bg-white text-neutral-800 border-[#E0D7C6] hover:bg-neutral-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <button
                id="btn-quickview-view-full-details"
                onClick={handleFullProductView}
                className="w-full text-center text-xs font-semibold text-neutral-800 hover:text-black hover:underline flex items-center justify-center gap-1"
              >
                <span>View Complete Artisan Details & Specifications</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
