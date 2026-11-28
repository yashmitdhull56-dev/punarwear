'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { ItemCategory, ItemCondition, ItemSize, ItemGenderFit, PublicListing } from '@/types';
import { Filter, X, SlidersHorizontal, ArrowUpDown, Sparkles } from 'lucide-react';

export default function BrowseClient() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as ItemCategory | null;
  const initialQuery = searchParams.get('q') || '';
  const initialPriceMax = searchParams.get('priceMax') ? Number(searchParams.get('priceMax')) : null;

  const { getPublicListings } = useStore();
  const allListings = getPublicListings();

  // Filters state
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | 'All'>(
    initialCategory || 'All'
  );
  const [selectedGender, setSelectedGender] = useState<ItemGenderFit | 'All'>('All');
  const [selectedSize, setSelectedSize] = useState<ItemSize | 'All'>('All');
  const [selectedCondition, setSelectedCondition] = useState<ItemCondition | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(initialPriceMax || 5000);
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc'>('newest');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories: (ItemCategory | 'All')[] = ['All', 'Women', 'Men', 'Ethnic', 'Vintage', 'Kids'];
  const sizes: (ItemSize | 'All')[] = ['All', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
  const conditions: (ItemCondition | 'All')[] = ['All', 'New with tags', 'Like new', 'Good', 'Fair'];
  const genders: (ItemGenderFit | 'All')[] = ['All', 'Women', 'Men', 'Unisex', 'Girls', 'Boys'];

  // Filtering & Sorting Logic
  const filteredListings = useMemo(() => {
    return allListings
      .filter((item) => {
        // Query match
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = item.title.toLowerCase().includes(q);
          const matchDesc = item.description.toLowerCase().includes(q);
          const matchBrand = item.brand?.toLowerCase().includes(q);
          const matchSub = item.subcategory.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchBrand && !matchSub) return false;
        }

        // Category
        if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;

        // Gender/Fit
        if (selectedGender !== 'All' && item.genderFit !== selectedGender) return false;

        // Size
        if (selectedSize !== 'All' && item.size !== selectedSize) return false;

        // Condition
        if (selectedCondition !== 'All' && item.condition !== selectedCondition) return false;

        // Max Price
        if (item.price > maxPrice) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'price_desc') return b.price - a.price;
        // newest
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [
    allListings,
    searchQuery,
    selectedCategory,
    selectedGender,
    selectedSize,
    selectedCondition,
    maxPrice,
    sortBy,
  ]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedGender('All');
    setSelectedSize('All');
    setSelectedCondition('All');
    setMaxPrice(5000);
    setSearchQuery('');
  };

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedGender !== 'All' ? 1 : 0) +
    (selectedSize !== 'All' ? 1 : 0) +
    (selectedCondition !== 'All' ? 1 : 0) +
    (maxPrice < 5000 ? 1 : 0) +
    (searchQuery ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header title & Active controls */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 border-b border-warm/80 gap-4">
        <div>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-charcoal/60 block mb-1">
            Curated Catalog
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-4xl font-normal tracking-tight text-charcoal">
            {selectedCategory !== 'All' ? `${selectedCategory} Collection` : 'All Verified Garments'}
          </h1>
          <p className="text-xs text-charcoal/60 mt-1 font-light">
            Showing <strong className="text-forest font-medium">{filteredListings.length}</strong> authenticated items with daylight media
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 bg-white border border-warm/80 text-charcoal text-[11px] font-medium tracking-wider uppercase px-4 py-2.5 rounded-sm"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-forest" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 rounded-[2px] bg-forest text-white text-[9px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 bg-white border border-warm/80 rounded-sm px-3.5 py-2 text-xs text-charcoal">
            <ArrowUpDown className="w-3 h-3 text-charcoal/50" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent focus:outline-none text-charcoal text-xs font-medium cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Browse Layout (Sidebar + Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-8">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-warm/80">
            <span className="text-[11px] font-semibold tracking-wider uppercase text-charcoal flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-forest" />
              <span>Filter Catalog</span>
            </span>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-[11px] text-terracotta hover:underline font-medium uppercase tracking-wider"
              >
                Reset All
              </button>
            )}
          </div>

          {/* Category */}
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 mb-2.5">
              Department
            </h4>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left text-xs px-3 py-2 rounded-sm transition-all flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-forest text-white font-medium'
                      : 'text-charcoal hover:bg-white hover:text-forest'
                  }`}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="pt-5 border-t border-warm/80">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60">
                Max Price
              </h4>
              <span className="text-xs font-semibold text-forest">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min={100}
              max={5000}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-forest cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-charcoal/50 mt-1 font-mono">
              <span>₹100</span>
              <span
                onClick={() => setMaxPrice(500)}
                className="text-terracotta cursor-pointer font-semibold underline underline-offset-2"
              >
                ₹500 Tier
              </span>
              <span>₹5,000+</span>
            </div>
          </div>

          {/* Size */}
          <div className="pt-5 border-t border-warm/80">
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 mb-2.5">
              Size
            </h4>
            <div className="grid grid-cols-4 gap-1.5">
              {sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`text-[11px] py-1.5 rounded-sm border text-center font-mono transition-all ${
                    selectedSize === sz
                      ? 'bg-forest text-white border-forest font-medium'
                      : 'border-warm/80 bg-white text-charcoal hover:border-forest/40'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div className="pt-5 border-t border-warm/80">
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 mb-2.5">
              Condition
            </h4>
            <div className="space-y-1">
              {conditions.map((cond) => (
                <button
                  key={cond}
                  onClick={() => setSelectedCondition(cond)}
                  className={`w-full text-left text-xs px-3 py-1.5 rounded-sm transition-all ${
                    selectedCondition === cond
                      ? 'bg-forest text-white font-medium'
                      : 'text-charcoal hover:bg-white hover:text-forest'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div className="pt-5 border-t border-warm/80">
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 mb-2.5">
              Gender / Fit
            </h4>
            <div className="space-y-1">
              {genders.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`w-full text-left text-xs px-3 py-1.5 rounded-sm transition-all ${
                    selectedGender === g
                      ? 'bg-forest text-white font-medium'
                      : 'text-charcoal hover:bg-white hover:text-forest'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Listings Grid */}
        <main className="md:col-span-3">
          {filteredListings.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-sm border border-warm/80 p-8 space-y-4">
              <div className="w-10 h-10 rounded-sm bg-forest/5 text-forest mx-auto flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-forest" />
              </div>
              <h3 className="font-serif-brand text-xl font-normal text-charcoal">
                No matching garments found
              </h3>
              <p className="text-xs text-charcoal/60 max-w-sm mx-auto font-light">
                Try widening your price range or clearing specific size and department filters.
              </p>
              <button
                onClick={resetFilters}
                className="bg-forest text-white text-[11px] tracking-wider uppercase px-5 py-2.5 rounded-sm font-medium hover:bg-forest/90"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredListings.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-xs md:hidden">
          <div className="w-4/5 max-w-xs bg-white h-full ml-auto p-5 overflow-y-auto space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-warm/80">
              <h3 className="font-serif-brand text-base text-charcoal">Filter Garments</h3>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-1 text-charcoal/70">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Department */}
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 mb-2">
                Department
              </h4>
              <div className="grid grid-cols-2 gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs p-2 rounded-sm border text-center ${
                      selectedCategory === cat
                        ? 'bg-forest text-white border-forest font-medium'
                        : 'border-warm/80 text-charcoal bg-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Max Price */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[10px] uppercase tracking-wider text-charcoal/60">Max Price:</span>
                <span className="text-forest font-semibold">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min={100}
                max={5000}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-forest"
              />
            </div>

            {/* Sizes */}
            <div>
              <h4 className="text-[10px] font-semibold uppercase tracking-widest text-charcoal/60 mb-2">
                Size
              </h4>
              <div className="grid grid-cols-4 gap-1.5">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`text-xs py-1.5 rounded-sm border text-center font-mono ${
                      selectedSize === sz
                        ? 'bg-forest text-white border-forest font-medium'
                        : 'border-warm/80 text-charcoal bg-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-warm/80 flex gap-2">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 text-[11px] uppercase tracking-wider border border-warm/80 rounded-sm font-medium"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-2.5 text-[11px] uppercase tracking-wider bg-forest text-white rounded-sm font-medium"
              >
                Apply ({filteredListings.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

