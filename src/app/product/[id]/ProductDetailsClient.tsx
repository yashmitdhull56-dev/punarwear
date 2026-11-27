'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductVideoPlayer } from '@/components/product/ProductVideoPlayer';
import { BuyerProtectionCard } from '@/components/product/BuyerProtectionCard';
import { ConditionBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ShieldCheck, Truck, RotateCcw, Heart, Share2, Check, ArrowLeft } from 'lucide-react';

interface ProductDetailsClientProps {
  productId: string;
}

export default function ProductDetailsClient({ productId }: ProductDetailsClientProps) {
  const router = useRouter();
  const { getPublicListingById } = useStore();
  const product = getPublicListingById(productId);

  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-brand text-2xl font-bold text-charcoal">Listing not found</h2>
        <p className="text-sm text-charcoal-muted">This item may have been sold or removed.</p>
        <Link href="/browse" className="inline-block bg-forest text-white px-5 py-2.5 rounded-full text-xs font-medium">
          Browse Other Listings
        </Link>
      </div>
    );
  }

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleBuyNow = () => {
    router.push(`/checkout?productId=${product.id}`);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Back button */}
      <Link
        href="/browse"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Explore</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Image Gallery & Video Player (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <ProductGallery media={product.media} title={product.title} />

          {/* Mandatory Natural Light Video Player */}
          {product.media.naturalLightVideo && (
            <ProductVideoPlayer videoUrl={product.media.naturalLightVideo} />
          )}
        </div>

        {/* Right Column: Pricing, Specs, Description & Escrow (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header Info */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-forest">
                {product.category} • {product.subcategory}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2 text-charcoal-muted hover:text-charcoal bg-white border border-warm rounded-full transition-colors"
                  title="Share Listing"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="p-2 text-charcoal-muted hover:text-charcoal bg-white border border-warm rounded-full transition-colors"
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-terracotta text-terracotta' : ''}`} />
                </button>
              </div>
            </div>

            <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal leading-snug">
              {product.title}
            </h1>

            {product.brand && (
              <p className="text-sm font-semibold text-forest mt-1">Brand: {product.brand}</p>
            )}
          </div>

          {/* Price Box */}
          <div className="p-4 bg-white rounded-2xl border border-warm space-y-2">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2">
                <span className="font-serif-brand text-3xl font-bold text-charcoal">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-charcoal-light line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {discountPercent && (
                <span className="text-xs font-bold bg-terracotta-light text-terracotta px-2.5 py-1 rounded-full border border-terracotta/20">
                  {discountPercent}% OFF Original
                </span>
              )}
            </div>

            <div className="pt-2 border-t border-warm flex items-center justify-between text-xs text-charcoal-muted">
              <span>Delivery Fee:</span>
              <strong className="text-charcoal">
                {product.shippingPaidBy === 'seller' ? (
                  <span className="text-forest font-semibold">Free (Covered by Seller)</span>
                ) : (
                  <span>+₹70 flat delivery fee</span>
                )}
              </strong>
            </div>
          </div>

          {/* Item Specs Grid */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 bg-[#FAF7F2] rounded-xl border border-warm">
              <span className="text-charcoal-muted block text-[11px]">Condition</span>
              <div className="mt-1">
                <ConditionBadge condition={product.condition} />
              </div>
            </div>

            <div className="p-3 bg-[#FAF7F2] rounded-xl border border-warm">
              <span className="text-charcoal-muted block text-[11px]">Size</span>
              <strong className="text-charcoal text-sm font-semibold block mt-1">
                {product.size} ({product.genderFit})
              </strong>
            </div>

            <div className="p-3 bg-[#FAF7F2] rounded-xl border border-warm">
              <span className="text-charcoal-muted block text-[11px]">Age of Item</span>
              <strong className="text-charcoal text-xs font-semibold block mt-1">
                {product.ageOfItem}
              </strong>
            </div>

            <div className="p-3 bg-[#FAF7F2] rounded-xl border border-warm">
              <span className="text-charcoal-muted block text-[11px]">Material & Colour</span>
              <strong className="text-charcoal text-xs font-semibold block mt-1 truncate">
                {product.material} • {product.colour}
              </strong>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="font-semibold text-sm text-charcoal">Seller Description</h3>
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed whitespace-pre-line bg-white p-4 rounded-xl border border-warm">
              {product.description}
            </p>
          </div>

          {/* Buy Action Buttons */}
          <div className="space-y-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              className="w-full text-base font-semibold"
              onClick={handleBuyNow}
            >
              Buy with Escrow Protection • ₹{product.price.toLocaleString('en-IN')}
            </Button>

            <p className="text-[11px] text-center text-charcoal-muted flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-forest" />
              <span>Money held securely until 5 days after delivery</span>
            </p>
          </div>

          {/* Strict Anonymity & Buyer Protection Card */}
          <BuyerProtectionCard />
        </div>
      </div>
    </div>
  );
}

