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
import { ShieldCheck, ArrowLeft, Heart, Share2, Check } from 'lucide-react';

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
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-serif-brand text-2xl font-bold text-[#222222]">Item Not Found</h2>
        <p className="text-sm text-[#666666]">This garment may have been sold or removed from the archive.</p>
        <Link href="/browse" className="inline-block bg-[#1F4D3A] text-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase rounded-sm">
          Return to Curations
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Return link */}
      <Link
        href="/browse"
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#666666] hover:text-[#1F4D3A] transition-colors mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Curations</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
        {/* Left Column: Visual daylight media */}
        <div className="lg:col-span-7 space-y-6">
          <ProductGallery media={product.media} title={product.title} />

          {/* Daylight Video Footage */}
          {product.media.naturalLightVideo && (
            <div className="border border-[#E0DCD3] p-4 bg-white space-y-2 rounded-sm">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#1F4D3A] block">
                Raw Daylight Video Capture
              </span>
              <ProductVideoPlayer videoUrl={product.media.naturalLightVideo} />
            </div>
          )}
        </div>

        {/* Right Column: Pricing, Specs, Description & Escrow */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Header Info */}
          <div className="space-y-2 pb-5 border-b border-[#E6E1D8]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#1F4D3A]">
                {product.category} • {product.subcategory}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2 border border-[#E0DCD3] bg-white text-[#555555] hover:text-[#222222] rounded-sm transition-colors"
                  title="Share"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Share2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className="p-2 border border-[#E0DCD3] bg-white text-[#555555] hover:text-[#222222] rounded-sm transition-colors"
                  title="Save"
                >
                  <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-[#C8553D] text-[#C8553D]' : ''}`} />
                </button>
              </div>
            </div>

            <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#222222] leading-tight">
              {product.title}
            </h1>

            {product.brand && (
              <p className="text-xs uppercase tracking-wider font-bold text-[#666666]">
                Brand: <span className="text-[#222222]">{product.brand}</span>
              </p>
            )}
          </div>

          {/* Price Box */}
          <div className="p-5 bg-white border border-[#E0DCD3] space-y-2 rounded-sm">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-3xl font-bold text-[#1F4D3A]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-sm font-mono text-[#888888] line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
              {discountPercent && (
                <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FBF0ED] text-[#C8553D] border border-[#C8553D]/25 px-2 py-0.5 rounded-[2px]">
                  {discountPercent}% Below MRP
                </span>
              )}
            </div>

            <div className="pt-2 border-t border-[#F0EDE6] flex items-center justify-between text-xs text-[#666666]">
              <span>Courier Delivery</span>
              <strong className="text-[#222222]">
                {product.shippingPaidBy === 'seller' ? (
                  <span className="text-[#1F4D3A] font-semibold">Complimentary (Covered by Seller)</span>
                ) : (
                  <span>+₹70 Doorstep Courier</span>
                )}
              </strong>
            </div>
          </div>

          {/* Specifications Matrix */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-3 bg-[#FAF7F2] border border-[#E0DCD3] rounded-sm">
              <span className="text-[10px] uppercase tracking-wider text-[#888888] font-semibold block">Condition</span>
              <div className="mt-1">
                <ConditionBadge condition={product.condition} />
              </div>
            </div>

            <div className="p-3 bg-[#FAF7F2] border border-[#E0DCD3] rounded-sm">
              <span className="text-[10px] uppercase tracking-wider text-[#888888] font-semibold block">Size & Fit</span>
              <strong className="text-[#222222] block mt-1">
                {product.size} • {product.genderFit}
              </strong>
            </div>

            <div className="p-3 bg-[#FAF7F2] border border-[#E0DCD3] rounded-sm">
              <span className="text-[10px] uppercase tracking-wider text-[#888888] font-semibold block">Age of Item</span>
              <strong className="text-[#222222] block mt-1">
                {product.ageOfItem}
              </strong>
            </div>

            <div className="p-3 bg-[#FAF7F2] border border-[#E0DCD3] rounded-sm">
              <span className="text-[10px] uppercase tracking-wider text-[#888888] font-semibold block">Material & Colour</span>
              <strong className="text-[#222222] block mt-1 truncate">
                {product.material} • {product.colour}
              </strong>
            </div>
          </div>

          {/* Story & Description */}
          <div className="space-y-1.5">
            <h3 className="text-[11px] uppercase tracking-wider font-bold text-[#555555]">
              Garment Notes
            </h3>
            <div className="text-xs sm:text-sm text-[#444444] leading-relaxed whitespace-pre-line bg-white p-4 border border-[#E0DCD3] rounded-sm">
              {product.description}
            </div>
          </div>

          {/* Direct Buy Action */}
          <div className="space-y-2.5 pt-2">
            <Button
              variant="primary"
              size="lg"
              className="w-full text-sm font-semibold tracking-wider uppercase h-12"
              onClick={handleBuyNow}
            >
              Buy via Platform Escrow • ₹{product.price.toLocaleString('en-IN')}
            </Button>

            <p className="text-[11px] text-center text-[#777777] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1F4D3A]" />
              <span>Funds held securely in escrow until 5 days after physical delivery</span>
            </p>
          </div>

          {/* Buyer Escrow Card */}
          <BuyerProtectionCard />
        </div>
      </div>
    </div>
  );
}
