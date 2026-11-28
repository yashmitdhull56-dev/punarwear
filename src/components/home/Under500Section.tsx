'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { Tag, ArrowRight, Sparkles } from 'lucide-react';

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
          {affordableListings.length > 0 && (
            <Link
              href="/browse?priceMax=500"
              className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:underline"
            >
              <span>See All Under ₹500</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {affordableListings.length === 0 ? (
          <div className="text-center py-10 px-6 rounded-2xl bg-white border border-warm space-y-3">
            <Tag className="w-8 h-8 text-terracotta mx-auto opacity-80" />
            <h3 className="font-serif-brand text-lg font-bold text-charcoal">
              Under ₹500 thrift deals will appear here
            </h3>
            <p className="text-xs text-charcoal-muted max-w-sm mx-auto">
              Our sellers list quality ethnic kurtas, tops, and vintage wear starting from just ₹100.
            </p>
            <Link
              href="/browse"
              className="inline-block text-xs text-forest font-semibold underline hover:text-forest-hover pt-1"
            >
              Browse All Categories
            </Link>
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
