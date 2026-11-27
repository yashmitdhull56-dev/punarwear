'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { ShoppingBag, ArrowRight, ShieldCheck, Trash2 } from 'lucide-react';

export default function CartPage() {
  const { getPublicListings, settings } = useStore();
  const sampleCartItem = getPublicListings()[0]; // active featured item

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex items-center gap-3 pb-4 border-b border-warm">
        <div className="w-10 h-10 rounded-full bg-forest-light text-forest flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-forest" />
        </div>
        <div>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">Shopping Bag</h1>
          <p className="text-xs text-charcoal-muted">Single-quantity pre-owned garments with escrow protection</p>
        </div>
      </div>

      {!sampleCartItem ? (
        <div className="bg-white rounded-2xl border border-warm p-12 text-center space-y-3">
          <p className="text-sm text-charcoal-muted">Your shopping bag is currently empty.</p>
          <Button variant="primary" onClick={() => (window.location.href = '/browse')}>
            Browse Clothes
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 bg-white rounded-2xl border border-warm p-5 space-y-4">
            <div className="flex gap-4 items-center">
              <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                <Image src={sampleCartItem.media.frontPhoto} alt={sampleCartItem.title} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase font-semibold text-forest block">{sampleCartItem.brand || 'Pre-owned'}</span>
                <h3 className="font-semibold text-sm text-charcoal truncate">{sampleCartItem.title}</h3>
                <p className="text-xs text-charcoal-muted mt-0.5">Size {sampleCartItem.size} • {sampleCartItem.condition}</p>
                <p className="text-sm font-bold text-forest mt-1">₹{sampleCartItem.price.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-warm flex items-center justify-between text-xs text-charcoal-muted">
              <span>One-of-a-kind piece (Quantity: 1)</span>
              <span className="text-emerald-700 font-medium">Ready for Courier Pickup</span>
            </div>
          </div>

          <div className="md:col-span-5 bg-white rounded-2xl border border-warm p-5 space-y-4 h-fit">
            <h3 className="font-semibold text-sm text-charcoal pb-2 border-b border-warm">Summary</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-charcoal-muted">
                <span>Subtotal</span>
                <span className="text-charcoal font-medium">₹{sampleCartItem.price}</span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>Delivery</span>
                <span>{sampleCartItem.shippingPaidBy === 'seller' ? 'Free' : `₹${settings.flatShippingFee}`}</span>
              </div>
              <div className="pt-2 border-t border-warm flex justify-between font-bold text-sm text-charcoal">
                <span>Total</span>
                <span className="text-forest text-base">
                  ₹{(sampleCartItem.price + (sampleCartItem.shippingPaidBy === 'seller' ? 0 : settings.flatShippingFee)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <Link
              href={`/checkout?productId=${sampleCartItem.id}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-hover text-white text-sm font-semibold py-3 rounded-full transition-all shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-warm text-[11px] text-charcoal-muted flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
              <span>Includes 5-day return guarantee & escrow protection.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

