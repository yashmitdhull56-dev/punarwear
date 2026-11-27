'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PublicListing } from '@/types';
import { ConditionBadge } from '@/components/ui/Badge';
import { Video, Heart, ShieldCheck } from 'lucide-react';

interface ProductCardProps {
  product: PublicListing;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group relative bg-white rounded-2xl border border-warm overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">
      {/* Product Image Container */}
      <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-[#F5F2EC]">
        {/* Main front photo */}
        <Image
          src={imageError ? 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800' : product.media.frontPhoto}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={() => setImageError(true)}
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          <ConditionBadge condition={product.condition} />
          {product.media.naturalLightVideo && (
            <span className="inline-flex items-center gap-1 bg-black/70 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-full font-medium shadow-sm">
              <Video className="w-3 h-3 text-terracotta" />
              <span>Raw Video</span>
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-2.5 right-2.5 p-2 rounded-full bg-white/80 hover:bg-white backdrop-blur-md text-charcoal transition-all shadow-sm z-10 touch-target flex items-center justify-center"
          aria-label="Save to Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isLiked ? 'fill-terracotta text-terracotta' : 'text-charcoal-muted'
            }`}
          />
        </button>

        {/* Shipping badge */}
        <div className="absolute bottom-2.5 left-2.5 z-10">
          {product.shippingPaidBy === 'seller' ? (
            <span className="text-[10px] bg-forest/90 text-white font-medium px-2 py-0.5 rounded-full backdrop-blur-xs">
              Free Delivery
            </span>
          ) : (
            <span className="text-[10px] bg-white/90 text-charcoal font-medium px-2 py-0.5 rounded-full backdrop-blur-xs border border-warm">
              +₹70 delivery
            </span>
          )}
        </div>
      </Link>

      {/* Product Content Details */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Brand & Size */}
          <div className="flex items-center justify-between text-xs text-charcoal-muted mb-1 font-medium">
            <span className="truncate max-w-[130px] text-forest font-semibold uppercase tracking-wider text-[11px]">
              {product.brand || 'Unbranded'}
            </span>
            <span className="bg-[#FAF7F2] border border-warm px-1.5 py-0.2 rounded text-[11px] text-charcoal font-medium">
              Size {product.size}
            </span>
          </div>

          {/* Title */}
          <Link href={`/product/${product.id}`} className="block">
            <h3 className="text-sm font-medium text-charcoal line-clamp-1 group-hover:text-forest transition-colors">
              {product.title}
            </h3>
          </Link>

          {/* Age of item */}
          <p className="text-[11px] text-charcoal-light mt-1">
            Age: {product.ageOfItem} • {product.genderFit}
          </p>
        </div>

        {/* Pricing row */}
        <div className="mt-3 pt-2 border-t border-warm/60 flex items-baseline justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base sm:text-lg font-bold text-charcoal">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-charcoal-light line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          {discountPercent && discountPercent > 0 && (
            <span className="text-[11px] font-semibold text-terracotta">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

