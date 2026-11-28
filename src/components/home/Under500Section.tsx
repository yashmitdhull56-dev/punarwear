'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight, Tag } from 'lucide-react';

export const Under500Section: React.FC = () => {
  const { getPublicListings } = useStore();
  const listings = getPublicListings().filter((l) => l.price <= 500).slice(0, 4);

  if (listings.length === 0) return null;

  return (
    <section className="bg-[#FAF7F2] border-t border-[#E6E1D8] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#C8553D]/10 border border-[#C8553D]/20 px-3 py-1 rounded-sm mb-3">
              <Tag className="w-3 h-3 text-[#C8553D]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8553D]">Curated Thrift</span>
            </div>
            <h2 className="font-serif-brand text-2xl sm:text-4xl text-[#222222] tracking-tight">Under ₹500</h2>
            <p className="text-xs text-[#888888] mt-1 font-light">Verified quality. Everyday prices.</p>
          </div>
          <Link
            href="/browse?priceMax=500"
            className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#C8553D] hover:text-[#B24731] transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {listings.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
