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

  // Filter orders for current buyer session
  const myOrders = orders.filter((o) => o.buyerId === currentUserId || !o.buyerId || o.buyerId === 'usr_buyer');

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
            <User className="w-7 h-7 text-forest" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-brand text-2xl font-bold text-charcoal">My Wardrobe Account</h1>
              <span className="text-xs font-medium bg-forest-light text-forest px-2.5 py-0.5 rounded-full">
                Buyer Member
              </span>
            </div>
            <p className="text-xs text-charcoal-muted mt-0.5">
              Escrow Protected Resale Orders • 5-Day Dispute Guarantee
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
          <Link
            href="/seller/onboarding"
            className="text-xs border border-warm text-charcoal px-4 py-2 rounded-full font-medium hover:bg-[#FAF7F2] transition-colors"
          >
            Sell Clothes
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
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-charcoal">Order #{ord.id}</span>
                      <OrderStatusBadge status={ord.status} />
                    </div>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      Placed on {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • Paid ₹{ord.totalAmountPaid}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setExpandedOrderId(isExpanded ? null : ord.id)}
                      className="text-xs text-forest hover:underline font-medium"
                    >
                      {isExpanded ? 'Hide Tracking Timeline' : 'Track Order'}
                    </button>
                    {canRequestReturn && ord.status === 'delivered' && (
                      <Button
                        size="sm"
                        variant="accent"
                        onClick={() => setSelectedOrderForReturn(ord.id)}
                      >
                        Request Return
                      </Button>
                    )}
                  </div>
                </div>

                {/* Product Detail Card */}
                <div className="p-4 sm:p-5 flex gap-4 items-center">
                  <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                    <Image
                      src={ord.listing.media.frontPhoto}
                      alt={ord.listing.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif-brand font-bold text-base text-charcoal truncate">
                      {ord.listing.title}
                    </h3>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      Size: {ord.listing.size} • Condition: {ord.listing.condition}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="font-mono font-bold text-forest">₹{ord.itemPrice}</span>
                      <span className="text-charcoal-light">•</span>
                      <span className="text-charcoal-muted">Courier: {ord.courierName || 'NimbusPost Delhivery'}</span>
                      {ord.trackingNumber && (
                        <>
                          <span className="text-charcoal-light">•</span>
                          <span className="font-mono text-charcoal">{ord.trackingNumber}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expandable Order Timeline */}
                {isExpanded && (
                  <div className="p-4 sm:p-6 bg-[#FDFBF7] border-t border-warm">
                    <h4 className="font-semibold text-xs uppercase tracking-wider text-charcoal mb-4">
                      Live Delivery Progress
                    </h4>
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
