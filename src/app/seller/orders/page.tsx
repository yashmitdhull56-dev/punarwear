'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { OrderStatusBadge } from '@/components/ui/Badge';
import { OrderTimeline } from '@/components/orders/OrderTimeline';
import { Truck, Package, ArrowLeft, Clock, ShieldCheck } from 'lucide-react';

export default function SellerOrdersPage() {
  const { orders, listings, sellers } = useStore();
  const currentSeller = sellers[0];

  const sellerListings = listings.filter((l) => l.sellerId === currentSeller?.id || l.sellerId === 'seller_001');
  const myOrders = orders.filter((o) => sellerListings.some((l) => l.id === o.listingId));

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <Link
        href="/seller/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Seller Studio</span>
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-warm gap-2">
        <div>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Orders to Ship
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Punarwear handles courier pickup from your address. Keep the package sealed and ready.
          </p>
        </div>
        <span className="text-xs font-semibold bg-forest-light text-forest px-3 py-1 rounded-full border border-forest/20">
          {myOrders.length} Shipments Active
        </span>
      </div>

      <div className="space-y-4">
        {myOrders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-warm p-12 text-center space-y-3">
            <Package className="w-10 h-10 text-charcoal-muted mx-auto" />
            <h3 className="font-serif-brand text-lg font-bold text-charcoal">No shipments right now</h3>
            <p className="text-xs text-charcoal-muted">When a buyer purchases your garment, pickup will be arranged automatically.</p>
          </div>
        ) : (
          myOrders.map((ord) => (
            <div key={ord.id} className="bg-white rounded-2xl border border-warm overflow-hidden shadow-xs space-y-4 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-warm gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-charcoal">Order #{ord.id}</span>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Courier: <strong className="text-forest">{ord.courierName}</strong> • Tracking:{' '}
                    <span className="font-mono">{ord.trackingNumber}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <OrderStatusBadge status={ord.status} />
                </div>
              </div>

              {/* Garment snippet */}
              <div className="flex gap-4 items-center">
                <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                  <Image src={ord.listing.media.frontPhoto} alt={ord.listing.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm text-charcoal truncate">{ord.listing.title}</h4>
                  <p className="text-xs text-charcoal-muted mt-0.5">
                    Price: ₹{ord.itemPrice} • Size: {ord.listing.size} • Commission: -₹{ord.commissionAmount}
                  </p>
                  <p className="text-xs text-forest font-bold mt-1">
                    Your Net Payout: ₹{ord.sellerPayoutAmount.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Pickup & Escrow Information */}
              <div className="bg-[#FAF7F2] p-3.5 rounded-xl border border-warm text-xs space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-charcoal flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-forest" />
                    <span>Doorstep Courier Instructions:</span>
                  </span>
                  <span className="text-[11px] text-forest font-medium">OTP Verification</span>
                </div>
                <p className="text-charcoal-muted">
                  Package must be securely packed in a flyer or box. Courier executive will scan the parcel barcode upon collection.
                </p>
              </div>

              {/* Shipment Timeline */}
              <OrderTimeline
                status={ord.status}
                deliveredAt={ord.deliveredAt}
                returnWindowEndsAt={ord.returnWindowEndsAt}
                courierName={ord.courierName}
                trackingNumber={ord.trackingNumber}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

