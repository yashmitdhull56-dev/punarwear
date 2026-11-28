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
import { Package, Heart, User, ShieldCheck } from 'lucide-react';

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
    alert('Return claim submitted. Punarwear administration will inspect your unboxing video against original listing media.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      {/* Header Profile Banner */}
      <div className="bg-white border border-[#E0DCD3] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-sm bg-[#FAF7F2] border border-[#E0DCD3] text-[#1F4D3A] flex items-center justify-center font-bold text-lg font-serif-brand">
            <User className="w-5 h-5 text-[#1F4D3A]" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <h1 className="font-serif-brand text-2xl font-bold text-[#222222]">
                Buyer Account
              </h1>
              <span className="text-[10px] uppercase tracking-wider font-bold bg-[#EBF3EF] text-[#1F4D3A] border border-[#1F4D3A]/20 px-2 py-0.5 rounded-[2px]">
                Escrow Protected
              </span>
            </div>
            <p className="text-xs text-[#666666]">
              Verified Resale Orders • 5-Day Dispute Guarantee
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link href="/browse">
            <Button variant="outline" size="sm">
              Explore Pieces
            </Button>
          </Link>
          <Link href="/seller/listings/new">
            <Button variant="primary" size="sm">
              Sell Pre-owned
            </Button>
          </Link>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex items-center gap-6 border-b border-[#E6E1D8] text-xs uppercase tracking-wider font-semibold">
        <span className="text-[#1F4D3A] border-b-2 border-[#1F4D3A] pb-3 flex items-center gap-1.5 font-bold">
          <Package className="w-3.5 h-3.5" />
          <span>My Orders ({myOrders.length})</span>
        </span>
        <Link href="/wishlist" className="text-[#666666] hover:text-[#222222] flex items-center gap-1.5 pb-3 transition-colors">
          <Heart className="w-3.5 h-3.5" />
          <span>Saved Wishlist</span>
        </Link>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {myOrders.length === 0 ? (
          <div className="text-center py-16 bg-white border border-[#E0DCD3] p-8 space-y-3 rounded-sm">
            <Package className="w-8 h-8 text-[#AAAAAA] mx-auto" />
            <h3 className="font-serif-brand text-lg font-bold text-[#222222]">No orders placed yet</h3>
            <p className="text-xs text-[#666666] max-w-sm mx-auto">
              Browse authentic pre-owned Indian ethnic and contemporary silhouettes protected by platform escrow.
            </p>
            <div className="pt-2">
              <Link href="/browse">
                <Button variant="primary" size="md">
                  Browse Collection
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          myOrders.map((ord) => {
            const isDelivered = ord.status === 'delivered';
            const canRequestReturn = isDelivered && ord.deliveredAt;
            const isExpanded = expandedOrderId === ord.id;

            return (
              <div
                key={ord.id}
                className="bg-white border border-[#E0DCD3] overflow-hidden rounded-sm space-y-0"
              >
                {/* Order Top Bar */}
                <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#E6E1D8] bg-[#FAF7F2] gap-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#222222]">Order #{ord.id}</span>
                      <OrderStatusBadge status={ord.status} />
                    </div>
                    <p className="text-[11px] text-[#666666]">
                      Placed on {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • Total ₹{ord.totalAmountPaid}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setExpandedOrderId(isExpanded ? null : ord.id)}
                      className="text-xs uppercase tracking-wider font-semibold text-[#1F4D3A] hover:underline"
                    >
                      {isExpanded ? 'Hide Tracking' : 'Track Courier'}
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
                  <div className="relative w-16 h-20 bg-[#F5F2EC] border border-[#E0DCD3] flex-shrink-0 overflow-hidden">
                    <Image
                      src={ord.listing.media.frontPhoto}
                      alt={ord.listing.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="font-serif-brand font-bold text-sm text-[#222222] truncate">
                      {ord.listing.title}
                    </h3>
                    <p className="text-xs text-[#666666]">
                      Size: {ord.listing.size} • Condition: {ord.listing.condition}
                    </p>
                    <div className="flex items-center gap-3 pt-1 text-xs">
                      <span className="font-mono font-bold text-[#1F4D3A]">₹{ord.itemPrice}</span>
                      <span className="text-[#CCCCCC]">•</span>
                      <span className="text-[#666666]">{ord.courierName || 'Delhivery Surface'}</span>
                      {ord.trackingNumber && (
                        <>
                          <span className="text-[#CCCCCC]">•</span>
                          <span className="font-mono text-[#222222] font-semibold">{ord.trackingNumber}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tracking Timeline */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 bg-[#FAF7F2] border-t border-[#E6E1D8]">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#777777] mb-4">
                      Courier Dispatch & Delivery Timeline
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
