'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, Shield, Video, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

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
    <section className="border-b border-[#E6E1D8] bg-[#FAF7F2]">
      {/* Editorial Hero Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-7">
          
          {/* Subtle Category Pill */}
          <div className="inline-flex items-center gap-2 border border-[#D9D4CB] bg-white px-3.5 py-1 rounded-sm text-[11px] font-semibold tracking-widest uppercase text-[#1F4D3A]">
            <span>Verified Indian Resale Platform</span>
          </div>

          {/* Statement Headline */}
          <h1 className="font-serif-brand text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#222222] leading-[1.08]">
            Wear it again.
          </h1>

          <p className="text-base sm:text-lg text-[#666666] max-w-2xl mx-auto leading-relaxed font-sans">
            A curated marketplace for pre-owned Indian ethnic wear, contemporary designer silhouettes, and archival handlooms. Daylight video verified. Protected by 5-day escrow.
          </p>

          {/* Search + Action Buttons */}
          <div className="pt-2 max-w-xl mx-auto space-y-4">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search raw silk sarees, khadi kurtas, linen jackets..."
                className="w-full bg-white border border-[#D9D4CB] rounded-sm py-3.5 pl-11 pr-28 text-xs sm:text-sm text-[#222222] placeholder-[#888888] focus:outline-none focus:border-[#1F4D3A] focus:ring-1 focus:ring-[#1F4D3A] transition-all shadow-xs"
              />
              <Search className="w-4 h-4 text-[#888888] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#1F4D3A] hover:bg-[#163B2C] text-white text-xs font-semibold px-4 rounded-sm tracking-wider uppercase transition-colors"
              >
                Search
              </button>
            </form>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Link href="/browse">
                <Button variant="primary" size="lg">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2" />
                </Button>
              </Link>
              <Link href="/seller/listings/new">
                <Button variant="outline" size="lg">
                  <span>List a Garment</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Pillar Architectural Trust Strip */}
      <div className="border-t border-[#E6E1D8] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E6E1D8]">
            
            <div className="flex items-start gap-3.5 pt-4 md:pt-0">
              <div className="w-8 h-8 rounded-sm bg-[#FAF7F2] border border-[#E6E1D8] text-[#1F4D3A] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Video className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                  Raw Daylight Media Standard
                </h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Every listed garment requires 4 raw daylight photos and 1 video. Stock photos and heavy editing are strictly barred.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
              <div className="w-8 h-8 rounded-sm bg-[#FAF7F2] border border-[#E6E1D8] text-[#1F4D3A] flex items-center justify-center flex-shrink-0 mt-0.5">
                <Shield className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                  5-Day Inspection Escrow
                </h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Payment is held securely in platform escrow. The seller is only paid 5 days after verified courier delivery.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
              <div className="w-8 h-8 rounded-sm bg-[#FAF7F2] border border-[#E6E1D8] text-[#1F4D3A] flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#222222]">
                  Doorstep Logistics & Anonymity
                </h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  We schedule courier pickup from the seller and doorstep delivery. Seller identity is never exposed to buyers.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
