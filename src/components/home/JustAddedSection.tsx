'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { ArrowRight, Sparkles, PlusCircle, ShoppingBag } from 'lucide-react';

export const JustAddedSection: React.FC = () => {
  const { getPublicListings } = useStore();
  const liveListings = getPublicListings().slice(0, 4);

  return (
    <section className="py-12 bg-white border-y border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-forest font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-terracotta" />
              <span>Verified Fresh Arrivals</span>
            </div>
            <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal mt-1">
              Just Added to Wardrobe
            </h2>
          </div>
          {liveListings.length > 0 && (
            <Link
              href="/browse?sort=newest"
              className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:text-forest-hover"
            >
              <span>Browse All New Arrivals</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {liveListings.length === 0 ? (
          <div className="text-center py-12 px-6 rounded-2xl bg-[#FAF7F2] border border-warm space-y-4">
            <div className="w-12 h-12 rounded-full bg-forest-light text-forest mx-auto flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-forest" />
            </div>
            <h3 className="font-serif-brand text-xl font-bold text-charcoal">
              No garments listed yet
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-muted max-w-md mx-auto">
              Be the very first seller on Punarwear! Clear your pre-loved wardrobe, upload daylight verification photos, and keep 100% of your earnings minus nominal commission.
            </p>
            <div className="pt-2">
              <Link
                href="/seller/listings/new"
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest-hover text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-sm"
              >
                <PlusCircle className="w-4 h-4 text-terracotta" />
                <span>List Your First Garment</span>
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
