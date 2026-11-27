'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Sparkles, ShieldCheck, ArrowRight, Video } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/browse?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/browse');
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] py-12 sm:py-20 border-b border-warm">
      {/* Subtle organic background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EBF3EF] rounded-full filter blur-3xl opacity-50 -z-10 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FBF0ED] rounded-full filter blur-3xl opacity-40 -z-10 -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          
          {/* Tagline & Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 border border-warm px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-4 h-4 text-terracotta" />
            <span className="text-xs font-semibold text-forest tracking-wider uppercase">
              India&apos;s Resale Fashion Marketplace
            </span>
          </div>

          <h1 className="font-serif-brand text-4xl sm:text-6xl font-bold tracking-tight text-charcoal leading-tight">
            Wear it again.
          </h1>

          <p className="text-base sm:text-lg text-charcoal-muted max-w-xl mx-auto leading-relaxed">
            Buy and sell pre-loved Indian ethnic wear, contemporary essentials, and vintage treasures. Verified raw daylight videos, platform escrow, and 100% anonymous transactions.
          </p>

          {/* Search Bar Container */}
          <form onSubmit={handleSearch} className="max-w-xl mx-auto relative pt-2">
            <div className="relative flex items-center shadow-md rounded-full bg-white border border-warm overflow-hidden focus-within:ring-2 focus-within:ring-forest transition-all">
              <Search className="w-5 h-5 text-charcoal-muted ml-4 sm:ml-5 flex-shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Banarasi sarees, linen shirts, Levi's jackets, kurtas..."
                className="w-full py-3.5 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm text-charcoal placeholder-charcoal-muted focus:outline-none"
              />
              <button
                type="submit"
                className="bg-forest hover:bg-forest-hover text-white text-xs sm:text-sm font-medium px-5 sm:px-6 py-2.5 sm:py-3 m-1.5 rounded-full transition-colors flex-shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          {/* Popular quick tags */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-charcoal-muted">
            <span className="font-medium text-charcoal">Trending:</span>
            <Link href="/browse?category=Ethnic" className="bg-white border border-warm px-3 py-1 rounded-full hover:border-forest transition-colors">
              Chanderi & Banarasi
            </Link>
            <Link href="/browse?category=Women" className="bg-white border border-warm px-3 py-1 rounded-full hover:border-forest transition-colors">
              Linen Blazers
            </Link>
            <Link href="/browse?priceMax=500" className="bg-terracotta-light text-terracotta font-medium border border-terracotta/20 px-3 py-1 rounded-full hover:bg-terracotta hover:text-white transition-colors">
              Under ₹500 Gems
            </Link>
            <Link href="/browse?category=Vintage" className="bg-white border border-warm px-3 py-1 rounded-full hover:border-forest transition-colors">
              Vintage Denim
            </Link>
          </div>

          {/* Action buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/browse"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-hover text-white text-sm font-medium px-6 py-3 rounded-full transition-all shadow-sm"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/seller/listings/new"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FAF7F2] text-charcoal border border-warm hover:border-forest text-sm font-medium px-6 py-3 rounded-full transition-all shadow-xs"
            >
              <Video className="w-4 h-4 text-terracotta" />
              <span>Sell With Raw Video</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

