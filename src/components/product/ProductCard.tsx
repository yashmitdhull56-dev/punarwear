'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PublicListing } from '@/types';
import { ConditionBadge } from '@/components/ui/Badge';
import { Video, Heart } from 'lucide-react';

interface ProductCardProps {
  product: PublicListing;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative bg-white border border-[#E0DCD3] hover:border-[#222222] transition-colors duration-200 flex flex-col">
      {/* Product Image Frame (3:4 Fashion ratio) */}
      <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-[#F5F2EC]">
        <Image
          src={imageError ? 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800' : product.media.frontPhoto}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          onError={() => setImageError(true)}
        />

        {/* Discrete Top Indicators */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 items-start z-10">
          <ConditionBadge condition={product.condition} />
          {product.media.naturalLightVideo && (
            <span className="inline-flex items-center gap-1 bg-[#1F4D3A] text-white text-[9px] px-1.5 py-0.5 rounded-[2px] font-semibold tracking-wider uppercase shadow-xs">
              <Video className="w-2.5 h-2.5" />
              <span>Daylight Video</span>
            </span>
          )}
        </div>

        {/* Minimal Bookmark / Wishlist button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute top-2.5 right-2.5 p-1.5 bg-white/90 hover:bg-white text-[#222222] rounded-[2px] transition-colors shadow-xs z-10"
          aria-label="Wishlist"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isLiked ? 'fill-[#C8553D] text-[#C8553D]' : 'text-[#555555]'
            }`}
          />
        </button>
      </Link>

      {/* Product Metadata (Clean Editorial Typography) */}
      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2 border-t border-[#EAE6DF] bg-white">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] tracking-widest uppercase font-semibold text-[#888888]">
            <span>{product.brand || product.category}</span>
            <span>Size {product.size}</span>
          </div>

          <Link href={`/product/${product.id}`} className="block">
            <h3 className="font-serif-brand font-bold text-sm text-[#222222] line-clamp-1 group-hover:text-[#1F4D3A] transition-colors">
              {product.title}
            </h3>
          </Link>
        </div>

        <div className="flex items-baseline justify-between pt-1 border-t border-[#F0EDE6]">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm sm:text-base font-bold text-[#1F4D3A]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] font-mono text-[#888888] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#666666]">
            {product.shippingPaidBy === 'seller' ? 'Free Courier' : '+ Courier'}
          </span>
        </div>
      </div>
    </div>
  );
};
