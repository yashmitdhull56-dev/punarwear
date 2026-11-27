'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ProductCard } from '@/components/product/ProductCard';
import { Heart, ArrowLeft } from 'lucide-react';

export default function WishlistPage() {
  const { getPublicListings } = useStore();
  // For demo, show sample liked listings
  const likedListings = getPublicListings().slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <Link
        href="/browse"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Exploring</span>
      </Link>

      <div className="flex items-center justify-between pb-4 border-b border-warm">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-full bg-terracotta-light text-terracotta flex items-center justify-center">
            <Heart className="w-5 h-5 fill-terracotta" />
          </div>
          <div>
            <h1 className="font-serif-brand text-2xl font-bold text-charcoal">Saved Wishlist</h1>
            <p className="text-xs text-charcoal-muted">Items you are eyeing for your conscious wardrobe</p>
          </div>
        </div>
        <span className="text-xs text-charcoal-muted font-medium">{likedListings.length} items saved</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        {likedListings.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

