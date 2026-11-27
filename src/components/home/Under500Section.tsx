'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { Tag, ArrowRight } from 'lucide-react';

export const Under500Section: React.FC = () => {
  const { getPublicListings } = useStore();
  const affordableListings = getPublicListings()
    .filter((p) => p.price <= 500)
    .slice(0, 4);

  return (
    <section className="py-12 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-terracotta font-semibold">
              <Tag className="w-3.5 h-3.5" />
              <span>Budget Conscious Resale</span>
            </div>
            <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal mt-1">
              Treasures Under ₹500
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
              Quality pre-owned fashion with verified daylight media for everyday thrifting.
            </p>
          </div>
          <Link
            href="/browse?priceMax=500"
            className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:underline"
          >
            <span>See All Under ₹500</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
          {affordableListings.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

