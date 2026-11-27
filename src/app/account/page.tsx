'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { Order, OrderStatus } from '@/types';
import { OrderStatusBadge } from '@/components/ui/Badge';
import { ReturnRequestModal } from '@/components/orders/ReturnRequestModal';
import { OrderTimeline } from '@/components/orders/OrderTimeline';
import { Button } from '@/components/ui/Button';
import { Package, RotateCcw, Truck, User, MapPin, Heart, Clock, ArrowRight } from 'lucide-react';

export default function AccountPage() {
  const { orders, currentUserId, requestReturn } = useStore();
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<string | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  // Filter orders for current buyer (Neha)
  const myOrders = orders.filter((o) => o.buyerId === currentUserId || o.buyerId === 'buyer_neha');

  const handleReturnSubmit = (data: {
    orderId: string;
    reason: any;
    notes: string;
    photos: string[];
    unboxingVideoUrl: string;
  }) => {
    requestReturn(data);
    alert('Return request submitted! Punarwear Admin will review your evidence against the seller listing.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header Profile Banner */}
      <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-forest-light text-forest flex items-center justify-center font-bold text-xl font-serif-brand">
            NS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-brand text-2xl font-bold text-charcoal">Neha Sharma</h1>
              <span className="text-xs font-medium bg-forest-light text-forest px-2.5 py-0.5 rounded-full">
                Buyer Profile
              </span>
            </div>
            <p className="text-xs text-charcoal-muted mt-0.5">
              Gurugram, Haryana • 9988776655 • Escrow Protected Member
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/browse"
            className="text-xs bg-forest text-white px-4 py-2 rounded-full font-medium hover:bg-forest-hover transition-colors"
          >
            Shop Wardrobe
          </Link>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex items-center gap-4 border-b border-warm text-sm font-medium pb-2">
        <span className="text-forest border-b-2 border-forest pb-2 font-bold flex items-center gap-2">
          <Package className="w-4 h-4" />
          <span>My Orders ({myOrders.length})</span>
        </span>
        <Link href="/wishlist" className="text-charcoal-muted hover:text-charcoal flex items-center gap-1.5 pb-2">
          <Heart className="w-4 h-4" />
          <span>Saved Wishlist</span>
        </Link>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {myOrders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-warm p-8 space-y-3">
            <Package className="w-10 h-10 text-charcoal-muted mx-auto" />
            <h3 className="font-serif-brand text-xl font-bold text-charcoal">No orders yet</h3>
            <p className="text-xs text-charcoal-muted">Start building your mindful pre-loved capsule collection today.</p>
            <Button variant="primary" onClick={() => (window.location.href = '/browse')}>
              Explore Marketplace
            </Button>
          </div>
        ) : (
          myOrders.map((ord) => {
            const isDelivered = ord.status === 'delivered';
            const canRequestReturn = isDelivered && ord.deliveredAt;
            const isExpanded = expandedOrderId === ord.id;

            return (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-warm overflow-hidden shadow-xs hover:border-forest/40 transition-all"
              >
                {/* Order Top Bar */}
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between border-b border-warm bg-[#FAF7F2]/60 gap-3">
                  <div>
                    <span className="text-[11px] font-mono text-charcoal-muted block">
                      Order #{ord.id} • Placed on {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                    </span>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      Total: <strong className="text-charcoal">₹{ord.totalAmountPaid.toLocaleString('en-IN')}</strong> (via Razorpay Escrow)
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <OrderStatusBadge status={ord.status} />

                    {/* Return Action Button if eligible */}
                    {canRequestReturn && (
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={() => setSelectedOrderForReturn(ord.id)}
                        className="text-xs"
                      >
                        <RotateCcw className="w-3.5 h-3.5 mr-1" />
                        <span>Request 5-Day Return</span>
                      </Button>
                    )}
                  </div>
                </div>

                {/* Order Body */}
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex gap-4 items-center">
                    <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                      <Image
                        src={ord.listing.media.frontPhoto}
                        alt={ord.listing.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-charcoal">{ord.listing.title}</h4>
                      <p className="text-xs text-charcoal-muted mt-0.5">
                        Size {ord.listing.size} • {ord.listing.condition} • {ord.listing.category}
                      </p>
                      <p className="text-xs text-charcoal-light mt-1">
                        Courier: <span className="text-charcoal font-medium">{ord.courierName}</span> ({ord.trackingNumber})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => setExpandedOrderId(isExpanded ? null : ord.id)}
                      className="text-xs font-medium text-forest hover:underline"
                    >
                      {isExpanded ? 'Hide Timeline ▲' : 'Track Shipment ▼'}
                    </button>
                    <Link
                      href={`/product/${ord.listingId}`}
                      className="text-xs bg-[#FAF7F2] border border-warm px-3 py-1.5 rounded-full hover:border-forest text-charcoal"
                    >
                      View Item
                    </Link>
                  </div>
                </div>

                {/* Expanded Timeline Accordion */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 border-t border-warm bg-[#FAF7F2]/40">
                    <OrderTimeline
                      status={ord.status}
                      deliveredAt={ord.deliveredAt}
                      returnWindowEndsAt={ord.returnWindowEndsAt}
                      courierName={ord.courierName}
                      trackingNumber={ord.trackingNumber}
                    />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Return Request Modal */}
      {selectedOrderForReturn && (
        <ReturnRequestModal
          orderId={selectedOrderForReturn}
          isOpen={Boolean(selectedOrderForReturn)}
          onClose={() => setSelectedOrderForReturn(null)}
          onSubmit={handleReturnSubmit}
        />
      )}
    </div>
  );
}

