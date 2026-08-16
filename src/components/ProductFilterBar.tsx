import React, { useState } from 'react';
import { 
  Filter, 
  X, 
  ChevronDown, 
  Sparkles, 
  SlidersHorizontal, 
  Check, 
  ArrowUpDown,
  RotateCcw
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES_CONFIG, OCCASIONS_LIST, MATERIALS_LIST } from '../data/products';
import { ProductCategory, ProductOccasion } from '../types';

export const ProductFilterBar: React.FC = () => {
  const { filters, setFilters, resetFilters, products } = useStore();
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  // Available unique colors in current category
  const availableColors = React.useMemo(() => {
    const colorMap = new Map<string, string>();
    products.forEach(p => {
      if (filters.category === 'all' || p.category === filters.category) {
        p.colors.forEach(c => colorMap.set(c.name, c.hex));
      }
    });
    return Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products, filters.category]);

  // Available sizes
  const availableSizes = React.useMemo(() => {
    const sizesSet = new Set<string>();
    products.forEach(p => {
      if (filters.category === 'all' || p.category === filters.category) {
        p.sizes.forEach(s => sizesSet.add(s));
      }
    });
    return Array.from(sizesSet);
  }, [products, filters.category]);

  const handleCategoryChange = (category: ProductCategory) => {
    setFilters(prev => ({
      ...prev,
      category,
      subCategory: 'all'
    }));
  };

  const toggleOccasion = (occasion: string) => {
    setFilters(prev => {
      const exists = prev.occasions.includes(occasion);
      return {
        ...prev,
        occasions: exists
          ? prev.occasions.filter(o => o !== occasion)
          : [...prev.occasions, occasion]
      };
    });
  };

  const toggleMaterial = (material: string) => {
    setFilters(prev => {
      const exists = prev.materials.includes(material);
      return {
        ...prev,
        materials: exists
          ? prev.materials.filter(m => m !== material)
          : [...prev.materials, material]
      };
    });
  };

  const toggleColor = (colorName: string) => {
    setFilters(prev => {
      const exists = prev.colors.includes(colorName);
      return {
        ...prev,
        colors: exists
          ? prev.colors.filter(c => c !== colorName)
          : [...prev.colors, colorName]
      };
    });
  };

  const toggleSize = (size: string) => {
    setFilters(prev => {
      const exists = prev.sizes.includes(size);
      return {
        ...prev,
        sizes: exists
          ? prev.sizes.filter(s => s !== size)
          : [...prev.sizes, size]
      };
    });
  };

  const activeFilterCount =
    (filters.occasions?.length || 0) +
    (filters.materials?.length || 0) +
    (filters.colors?.length || 0) +
    (filters.sizes?.length || 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.maxPrice < 5000 ? 1 : 0);

  return (
    <div className="bg-white border-b border-[#E8E2D6] sticky top-[73px] z-30 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        
        {/* Top Controls Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 scrollbar-none">
            {CATEGORIES_CONFIG.map(cat => {
              const isSelected = filters.category === cat.id;
              return (
                <button
                  key={cat.id}
                  id={`filter-tab-${cat.id}`}
                  onClick={() => handleCategoryChange(cat.id as ProductCategory)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#1C1B1F] text-white shadow-xs'
                      : 'bg-[#FAF9F6] text-neutral-600 hover:bg-[#F2ECE1] hover:text-black border border-[#EBE4D8]'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-neutral-200/70 text-neutral-600'
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Action: Filters Drawer Toggle & Sort dropdown */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            
            {/* Filter Toggle Button */}
            <button
              id="btn-toggle-filters"
              onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors flex items-center gap-2 ${
                activeFilterCount > 0
                  ? 'bg-[#EFE9DD] border-[#D5C9B7] text-[#54412B]'
                  : 'bg-white border-[#E0D7C6] text-neutral-800 hover:bg-[#FAF9F6]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-4.5 h-4.5 rounded-full bg-[#1C1B1F] text-white text-[10px] font-bold flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* In Stock Only Toggle */}
            <label className="hidden md:flex items-center gap-2 text-xs font-medium text-neutral-700 cursor-pointer select-none">
              <input
                id="checkbox-in-stock-only"
                type="checkbox"
                checked={filters.inStockOnly}
                onChange={e => setFilters(prev => ({ ...prev, inStockOnly: e.target.checked }))}
                className="w-4 h-4 rounded text-neutral-900 focus:ring-neutral-900 border-neutral-300"
              />
              <span>In Stock Only</span>
            </label>

            {/* Sort Select */}
            <div className="relative">
              <select
                id="select-sort-by"
                value={filters.sortBy}
                onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value as any }))}
                className="appearance-none bg-[#FAF9F6] border border-[#E0D7C6] text-neutral-800 text-xs font-medium py-2 pl-3 pr-8 rounded-lg focus:outline-none focus:ring-1 focus:ring-neutral-900"
              >
                <option value="featured">Sort: Atelier Featured</option>
                <option value="newest">Sort: New Arrivals</option>
                <option value="price-asc">Sort: Price (Low to High)</option>
                <option value="price-desc">Sort: Price (High to Low)</option>
                <option value="rating">Sort: Highest Customer Rating</option>
              </select>
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>

            {/* Reset Filters if any active */}
            {activeFilterCount > 0 && (
              <button
                id="btn-reset-filters-quick"
                onClick={resetFilters}
                className="p-2 text-neutral-500 hover:text-neutral-900 text-xs flex items-center gap-1"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Expandable Filter Details Panel */}
        {isFilterPanelOpen && (
          <div className="pt-4 mt-3 border-t border-[#E8E2D6] space-y-5 animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Occasion Filter */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">Occasion</p>
                <div className="flex flex-wrap gap-1.5">
                  {OCCASIONS_LIST.map(occ => {
                    const isSelected = filters.occasions.includes(occ);
                    return (
                      <button
                        key={occ}
                        onClick={() => toggleOccasion(occ)}
                        className={`text-xs px-2.5 py-1 rounded-md border transition-all ${
                          isSelected
                            ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                            : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-neutral-400'
                        }`}
                      >
                        {occ}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Material Craftsmanship Filter */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">Fine Material</p>
                <div className="flex flex-wrap gap-1.5">
                  {MATERIALS_LIST.map(mat => {
                    const isSelected = filters.materials.includes(mat);
                    return (
                      <button
                        key={mat}
                        onClick={() => toggleMaterial(mat)}
                        className={`text-xs px-2.5 py-1 rounded-md border transition-all ${
                          isSelected
                            ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                            : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-neutral-400'
                        }`}
                      >
                        {mat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Swatches */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">Color Palette</p>
                <div className="flex flex-wrap gap-2">
                  {availableColors.map(col => {
                    const isSelected = filters.colors.includes(col.name);
                    return (
                      <button
                        key={col.name}
                        onClick={() => toggleColor(col.name)}
                        className={`w-6 h-6 rounded-full border flex items-center justify-center transition-transform ${
                          isSelected
                            ? 'ring-2 ring-neutral-900 scale-110'
                            : 'border-neutral-300 hover:scale-105'
                        }`}
                        style={{ backgroundColor: col.hex }}
                        title={col.name}
                      >
                        {isSelected && (
                          <Check className={`w-3.5 h-3.5 ${col.hex === '#111111' || col.hex === '#1C1B1F' ? 'text-white' : 'text-neutral-900'}`} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size & Stock Selection */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-2">Size Availability</p>
                <div className="flex flex-wrap gap-1.5">
                  {availableSizes.map(size => {
                    const isSelected = filters.sizes.includes(size);
                    return (
                      <button
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`text-xs px-2.5 py-1 rounded-md border font-medium transition-all ${
                          isSelected
                            ? 'bg-[#1C1B1F] text-white border-[#1C1B1F]'
                            : 'bg-[#FAF9F6] text-neutral-700 border-[#E2DACD] hover:border-neutral-400'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Bottom Actions of Filter Panel */}
            <div className="flex items-center justify-between pt-3 border-t border-[#E8E2D6]">
              <div className="text-xs text-neutral-500">
                {activeFilterCount > 0 ? (
                  <span>{activeFilterCount} active filters applied</span>
                ) : (
                  <span>Showing all creations</span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  id="btn-reset-filters-panel"
                  onClick={resetFilters}
                  className="text-xs text-neutral-600 hover:text-neutral-900 underline"
                >
                  Clear All
                </button>
                <button
                  id="btn-apply-filters-close"
                  onClick={() => setIsFilterPanelOpen(false)}
                  className="px-4 py-1.5 bg-[#1C1B1F] text-white text-xs font-semibold rounded-lg hover:bg-black"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
