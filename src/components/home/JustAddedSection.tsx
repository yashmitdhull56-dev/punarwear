'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const JustAddedSection: React.FC = () => {
  const { getPublicListings } = useStore();
  const liveListings = getPublicListings().slice(0, 4);

  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#E6E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#E6E1D8] gap-3">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1F4D3A]">
              Curated Arrivals
            </span>
            <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#222222] mt-1">
              Fresh to the Wardrobe
            </h2>
          </div>
          {liveListings.length > 0 && (
            <Link
              href="/browse?sort=newest"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#1F4D3A] hover:text-[#163B2C] transition-colors"
            >
              <span>Explore All Arrivals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {liveListings.length === 0 ? (
          <div className="text-center py-16 px-6 bg-[#FAF7F2] border border-[#E0DCD3] space-y-4 max-w-2xl mx-auto">
            <span className="text-[10px] uppercase tracking-widest text-[#888888] font-bold">
              Marketplace Open
            </span>
            <h3 className="font-serif-brand text-2xl font-bold text-[#222222]">
              Be the first to list pre-owned fashion
            </h3>
            <p className="text-xs sm:text-sm text-[#666666] max-w-md mx-auto leading-relaxed">
              Declutter your wardrobe with verified raw daylight photos. Punarwear arranges doorstep courier pickup and transfers your payout 5 days after delivery.
            </p>
            <div className="pt-2">
              <Link href="/seller/listings/new">
                <Button variant="primary" size="md">
                  <Plus className="w-3.5 h-3.5 mr-1 text-[#C8553D]" />
                  <span>List Your First Garment</span>
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {liveListings.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
