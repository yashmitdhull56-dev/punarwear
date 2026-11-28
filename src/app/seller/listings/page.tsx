'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { ListingStatus } from '@/types';
import { ListingStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PlusCircle, Tag, ArrowLeft, Filter, AlertCircle, Eye } from 'lucide-react';

export default function SellerListingsPage() {
  const { listings, sellers, mySellerId } = useStore();
  const currentSeller = sellers[0];

  const [filterStatus, setFilterStatus] = useState<ListingStatus | 'all'>('all');

  const sellerListings = listings.filter(
    (l) => (mySellerId && l.sellerId === mySellerId) || l.sellerId === currentSeller?.id || l.sellerId === 'seller_001'
  );

  const filtered = sellerListings.filter((l) => {
    if (filterStatus === 'all') return true;
    return l.status === filterStatus;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Top back */}
      <Link
        href="/seller/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Seller Studio</span>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-warm">
        <div>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            My Wardrobe Listings
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Manage your pre-owned inventory, review statuses, and track views.
          </p>
        </div>

        <Link
          href="/seller/listings/new"
          className="inline-flex items-center gap-1.5 bg-forest hover:bg-forest-hover text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm w-fit"
        >
          <PlusCircle className="w-4 h-4 text-terracotta" />
          <span>Add New Garment</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 text-xs font-medium">
        {(['all', 'live', 'pending', 'sold', 'rejected', 'removed'] as (ListingStatus | 'all')[]).map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1.5 rounded-full capitalize whitespace-nowrap transition-all ${
              filterStatus === st
                ? 'bg-forest text-white font-semibold'
                : 'bg-white border border-warm text-charcoal hover:border-forest'
            }`}
          >
            {st} ({st === 'all' ? sellerListings.length : sellerListings.filter((l) => l.status === st).length})
          </button>
        ))}
      </div>

      {/* Listings List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-warm p-12 text-center space-y-3">
            <Tag className="w-10 h-10 text-charcoal-muted mx-auto" />
            <h3 className="font-serif-brand text-lg font-bold text-charcoal">No listings in this view</h3>
            <p className="text-xs text-charcoal-muted">Create a new listing to sell pre-owned clothes with raw media.</p>
            <Button variant="primary" onClick={() => (window.location.href = '/seller/listings/new')}>
              List an Item
            </Button>
          </div>
        ) : (
          filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-warm p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-xs transition-shadow"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                  <Image src={item.media.frontPhoto} alt={item.title} fill className="object-cover" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <ListingStatusBadge status={item.status} />
                    <span className="text-[11px] text-charcoal-muted font-mono">{item.id}</span>
                  </div>

                  <h3 className="font-semibold text-sm text-charcoal truncate">{item.title}</h3>

                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Size: <strong>{item.size}</strong> • {item.condition} • {item.category} ({item.subcategory})
                  </p>

                  {/* Rejection / Removal Reason if present */}
                  {item.rejectionReason && (
                    <div className="mt-2 text-[11px] text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                      <span>Rejection Reason: {item.rejectionReason}</span>
                    </div>
                  )}

                  {item.removalReason && (
                    <div className="mt-2 text-[11px] text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-md flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600 flex-shrink-0" />
                      <span>Admin Removal Notice: {item.removalReason}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Price & Actions */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-warm gap-2 flex-shrink-0">
                <div className="text-left sm:text-right">
                  <span className="text-base font-bold text-forest">₹{item.price}</span>
                  <span className="block text-[10px] text-charcoal-muted">
                    {item.shippingPaidBy === 'seller' ? 'Seller Pays Delivery' : 'Buyer Pays Delivery'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {item.status === 'live' && (
                    <Link
                      href={`/product/${item.id}`}
                      className="text-xs bg-[#FAF7F2] border border-warm px-3 py-1.5 rounded-full text-charcoal hover:border-forest flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

