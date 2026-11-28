'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight, Plus } from 'lucide-react';

export const JustAddedSection: React.FC = () => {
  const { getPublicListings } = useStore();
  const liveListings = getPublicListings().slice(0, 4);

  return (
    <section className="bg-white border-t border-[#E6E1D8] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1F4D3A]">Curated Arrivals</span>
            <h2 className="font-serif-brand text-2xl sm:text-4xl text-[#222222] mt-1 tracking-tight">Fresh to the Wardrobe</h2>
          </div>
          {liveListings.length > 0 && (
            <Link
              href="/browse"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#1F4D3A] hover:text-[#163B2C] transition-colors"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {liveListings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 bg-[#FAF7F2] border border-dashed border-[#D9D4CB] text-center space-y-5 rounded-sm">
            <div className="w-14 h-14 rounded-sm bg-white border border-[#E6E1D8] flex items-center justify-center">
              <Plus className="w-6 h-6 text-[#1F4D3A]" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase tracking-widest text-[#AAAAAA] font-semibold block">Marketplace Open</span>
              <h3 className="font-serif-brand text-xl sm:text-2xl text-[#222222]">Be first to list pre-owned fashion</h3>
              <p className="text-xs text-[#888888] max-w-sm mx-auto leading-relaxed font-light">
                Declutter your wardrobe. Punarwear arranges doorstep courier pickup and transfers your payout 5 days after delivery.
              </p>
            </div>
            <Link
              href="/seller/listings/new"
              className="inline-flex items-center gap-2 bg-[#1F4D3A] text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-sm hover:bg-[#163B2C] transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
              <span>List Your First Garment</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {liveListings.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
