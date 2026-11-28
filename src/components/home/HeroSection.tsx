'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(query.trim() ? `/browse?q=${encodeURIComponent(query.trim())}` : '/browse');
  };

  return (
    <section className="relative overflow-hidden bg-[#1A3328]">
      {/* Background fashion photo */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&auto=format&fit=crop&q=80"
          alt="Punarwear curated fashion"
          fill
          className="object-cover object-center opacity-40"
          priority
        />
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A3328]/95 via-[#1A3328]/75 to-[#1A3328]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A3328]/60 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 lg:py-40">
        <div className="max-w-2xl animate-fade-in-up stagger">

          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 border border-white/20 bg-white/5 backdrop-blur-sm px-3.5 py-1.5 rounded-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D] flex-shrink-0" />
            <span className="text-[10px] text-white/80 tracking-[0.25em] uppercase font-medium">India's Verified Resale Platform</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif-brand text-5xl sm:text-6xl lg:text-7xl text-white font-bold tracking-tight leading-[1.06]">
            Wear it<br />again.
          </h1>

          <p className="mt-5 text-sm sm:text-base text-white/60 leading-relaxed max-w-lg font-light">
            Pre-owned Indian ethnic wear, contemporary silhouettes, and archival handlooms — daylight video verified, doorstep delivered, 5-day escrow protected.
          </p>

          {/* Search */}
          <form onSubmit={handleSearch} className="mt-8 flex gap-2">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-[#AAAAAA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sarees, kurtas, linen jackets…"
                className="w-full bg-white border-0 rounded-sm pl-10 pr-4 py-3 text-sm text-[#222222] placeholder-[#AAAAAA] focus:outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>
            <button
              type="submit"
              className="bg-[#C8553D] hover:bg-[#B24731] text-white text-xs font-semibold uppercase tracking-wider px-5 rounded-sm transition-colors flex-shrink-0"
            >
              Search
            </button>
          </form>

          {/* CTA row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 bg-white text-[#1F4D3A] text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-sm hover:bg-[#F5F2EC] transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/seller/listings/new"
              className="inline-flex items-center gap-2 border border-white/30 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-sm hover:border-white/60 hover:bg-white/5 transition-all"
            >
              <span>Sell a Garment</span>
            </Link>
          </div>

          {/* Trust micro-row */}
          <div className="mt-10 flex flex-wrap gap-5">
            {['₹0 Listing Fee', 'Daylight Video Required', '5-Day Buyer Escrow', '100% Anonymous'].map((t) => (
              <span key={t} className="text-[11px] text-white/50 tracking-wider font-light">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
