'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight, Tag } from 'lucide-react';

export const Under500Section: React.FC = () => {
  const { getPublicListings } = useStore();
  const affordableListings = getPublicListings()
    .filter((p) => p.price <= 500)
    .slice(0, 4);

  return (
    <section className="py-14 sm:py-20 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#E6E1D8] gap-3">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8553D]">
              <Tag className="w-3 h-3" />
              <span>Conscious Resale</span>
            </div>
            <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#222222] mt-1">
              Curated Under ₹500
            </h2>
          </div>
          {affordableListings.length > 0 && (
            <Link
              href="/browse?priceMax=500"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-[#C8553D] hover:text-[#AF442E] transition-colors"
            >
              <span>View All Under ₹500</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {affordableListings.length === 0 ? (
          <div className="text-center py-12 px-6 bg-white border border-[#E0DCD3] space-y-2 max-w-lg mx-auto">
            <h3 className="font-serif-brand text-lg font-bold text-[#222222]">
              Under ₹500 thrift pieces will appear here
            </h3>
            <p className="text-xs text-[#666666] leading-relaxed">
              Ethnic dupattas, tops, and vintage denim starting at ₹100. Check back as new sellers submit verified daylight listings.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            {affordableListings.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
