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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header title & Active controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-warm gap-4">
        <div>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            {selectedCategory !== 'All' ? `${selectedCategory} Collection` : 'All Pre-Owned Listings'}
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Showing <strong className="text-forest font-semibold">{filteredListings.length}</strong> verified raw items available across India
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile Filter Toggle Button */}
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 bg-white border border-warm text-charcoal text-xs font-medium px-4 py-2.5 rounded-full shadow-xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-forest" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-forest text-white text-[10px] flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 bg-white border border-warm rounded-full px-3 py-1.5 text-xs text-charcoal">
            <ArrowUpDown className="w-3.5 h-3.5 text-charcoal-muted" />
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-6">
        
        {/* Desktop Sidebar Filters */}
        <aside className="hidden md:block space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-warm">
            <span className="font-semibold text-sm text-charcoal flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-forest" />
              <span>Filters</span>
            </span>
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs text-terracotta hover:underline font-medium"
              >
                Reset All
              </button>
            )}
          </div>

          {/* Category */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-2.5">
              Department
            </h4>
            <div className="space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-forest text-white font-medium'
                      : 'text-charcoal hover:bg-[#FAF7F2]'
                  }`}
                >
                  <span>{cat}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="pt-4 border-t border-warm">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">
                Max Price
              </h4>
              <span className="text-xs font-bold text-forest">₹{maxPrice.toLocaleString('en-IN')}</span>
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
            <div className="flex justify-between text-[10px] text-charcoal-light mt-1">
              <span>₹100</span>
              <span
                onClick={() => setMaxPrice(500)}
                className="text-terracotta cursor-pointer font-bold underline"
              >
                ₹500 Tier
              </span>
              <span>₹5,000+</span>
            </div>
          </div>

          {/* Size */}
          <div className="pt-4 border-t border-warm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-2.5">
              Size
            </h4>
            <div className="grid grid-cols-3 gap-1.5">
              {sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`text-xs py-1.5 rounded-lg border text-center transition-all ${
                    selectedSize === sz
                      ? 'bg-forest text-white border-forest font-medium'
                      : 'border-warm bg-white text-charcoal hover:border-charcoal'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Condition */}
          <div className="pt-4 border-t border-warm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-2.5">
              Condition
            </h4>
            <div className="space-y-1.5">
              {conditions.map((cond) => (
                <button
                  key={cond}
                  onClick={() => setSelectedCondition(cond)}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all ${
                    selectedCondition === cond
                      ? 'bg-forest text-white font-medium'
                      : 'text-charcoal hover:bg-[#FAF7F2]'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div className="pt-4 border-t border-warm">
            <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-2.5">
              Gender / Fit
            </h4>
            <div className="space-y-1.5">
              {genders.map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-all ${
                    selectedGender === g
                      ? 'bg-forest text-white font-medium'
                      : 'text-charcoal hover:bg-[#FAF7F2]'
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
            <div className="text-center py-16 bg-white rounded-2xl border border-warm p-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-forest-light text-forest mx-auto flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-forest" />
              </div>
              <h3 className="font-serif-brand text-xl font-bold text-charcoal">
                No matching clothes found
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-muted max-w-sm mx-auto">
                Try widening your price range or clearing specific size and department filters.
              </p>
              <button
                onClick={resetFilters}
                className="bg-forest text-white text-xs px-5 py-2.5 rounded-full font-medium hover:bg-forest-hover"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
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
            <div className="flex items-center justify-between pb-3 border-b border-warm">
              <h3 className="font-semibold text-base text-charcoal">Filter Clothes</h3>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-1">
                <X className="w-5 h-5 text-charcoal" />
              </button>
            </div>

            {/* Department */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                Department
              </h4>
              <div className="grid grid-cols-2 gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs p-2 rounded-lg border text-center ${
                      selectedCategory === cat
                        ? 'bg-forest text-white border-forest font-medium'
                        : 'border-warm text-charcoal'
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
                <span className="font-bold">Max Price:</span>
                <span className="text-forest font-bold">₹{maxPrice}</span>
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
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                Size
              </h4>
              <div className="grid grid-cols-4 gap-1.5">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`text-xs py-1.5 rounded-lg border text-center ${
                      selectedSize === sz
                        ? 'bg-forest text-white border-forest'
                        : 'border-warm text-charcoal'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-warm flex gap-2">
              <button
                onClick={resetFilters}
                className="flex-1 py-2 text-xs border border-warm rounded-full font-medium"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 py-2 text-xs bg-forest text-white rounded-full font-medium"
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

