'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { ListingStatusBadge, OrderStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  Package,
  TrendingUp,
  AlertTriangle,
  Clock,
  Settings,
  Plus,
  ArrowUpRight,
  ShieldAlert,
  Truck,
  Eye,
} from 'lucide-react';

export default function SellerDashboardPage() {
  const { sellers, listings, orders, currentUserId, mySellerId } = useStore();
  const currentSeller = sellers[0];

  const sellerListings = listings.filter(
    (l) => (mySellerId && l.sellerId === mySellerId) || l.sellerId === currentSeller?.id || l.sellerId === `seller_${currentUserId}`
  );
  const liveCount = sellerListings.filter((l) => l.status === 'live').length;
  const pendingCount = sellerListings.filter((l) => l.status === 'pending').length;
  const soldCount = sellerListings.filter((l) => l.status === 'sold').length;

  // Orders fulfilled by this seller
  const sellerOrders = orders.filter((o) =>
    sellerListings.some((l) => l.id === o.listingId)
  );

  // Earnings calculation
  const pendingEarnings = sellerOrders
    .filter((o) => o.status !== 'payout_eligible' && o.status !== 'paid_out' && o.status !== 'refunded')
    .reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);

  const eligibleEarnings = sellerOrders
    .filter((o) => o.status === 'payout_eligible')
    .reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);

  const paidEarnings = sellerOrders
    .filter((o) => o.status === 'paid_out')
    .reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);

  const warningsCount = currentSeller?.warningsCount || 0;
  const isSuspended = currentSeller?.isSuspended || warningsCount >= 3;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      {/* Suspension Alert if applicable */}
      {isSuspended && (
        <div className="bg-[#FEF2F2] border border-[#FECACA] p-5 text-[#991B1B] flex items-start gap-3 rounded-sm">
          <ShieldAlert className="w-5 h-5 text-[#991B1B] flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-bold text-sm">
              Account Suspended: 3 Policy Warnings Received
            </h3>
            <p className="text-xs leading-relaxed">
              {currentSeller?.suspensionReason ||
                'Selling privileges frozen due to daylight media non-compliance or contact info exchange.'}
            </p>
          </div>
        </div>
      )}

      {/* Warning Notice */}
      {!isSuspended && warningsCount > 0 && (
        <div className="bg-[#FFFBEB] border border-[#FDE68A] p-4 text-[#92400E] flex items-center justify-between text-xs rounded-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#92400E]" />
            <span>Policy Notice: You have received {warningsCount} of 3 maximum warnings.</span>
          </div>
          <span className="font-mono font-bold">{warningsCount}/3</span>
        </div>
      )}

      {/* Header Profile Summary */}
      <div className="bg-white border border-[#E0DCD3] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-[#222222]">
              {currentSeller?.businessOrDisplayName || 'Seller Studio'}
            </h1>
            <span className="text-[10px] uppercase tracking-wider font-bold bg-[#EBF3EF] text-[#1F4D3A] border border-[#1F4D3A]/20 px-2 py-0.5 rounded-[2px]">
              Verified Partner
            </span>
          </div>
          <p className="text-xs text-[#666666]">
            Confidential Resale Account • Escrow Protected Settlement
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/seller/onboarding">
            <Button variant="outline" size="sm">
              <Settings className="w-3.5 h-3.5 mr-1" />
              <span>Courier & Payouts</span>
            </Button>
          </Link>
          <Link href="/seller/listings/new">
            <Button variant="primary" size="sm">
              <Plus className="w-3.5 h-3.5 mr-1 text-[#C8553D]" />
              <span>New Listing</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Executive Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-[#E0DCD3] p-5 space-y-1 rounded-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888] block">
            Live Wardrobe
          </span>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1F4D3A]">
            {liveCount}
          </p>
          <span className="text-[11px] text-[#777777] block">
            {pendingCount} in daylight review
          </span>
        </div>

        <div className="bg-white border border-[#E0DCD3] p-5 space-y-1 rounded-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888] block">
            Orders to Ship
          </span>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#222222]">
            {sellerOrders.filter((o) => o.status === 'paid' || o.status === 'pickup_scheduled').length}
          </p>
          <Link href="/seller/orders" className="text-[11px] text-[#1F4D3A] font-semibold hover:underline block">
            View courier pickups →
          </Link>
        </div>

        <div className="bg-white border border-[#E0DCD3] p-5 space-y-1 rounded-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888] block">
            Escrow Inspection
          </span>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#C8553D]">
            ₹{pendingEarnings.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-[#777777] block">
            5-day buyer inspection
          </span>
        </div>

        <div className="bg-white border border-[#E0DCD3] p-5 space-y-1 rounded-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#888888] block">
            Settled Payouts
          </span>
          <p className="font-mono text-2xl sm:text-3xl font-bold text-[#1F4D3A]">
            ₹{paidEarnings.toLocaleString('en-IN')}
          </p>
          <Link href="/seller/earnings" className="text-[11px] text-[#1F4D3A] font-semibold hover:underline block">
            View payout ledger →
          </Link>
        </div>
      </div>

      {/* Quick Navigation Tabs */}
      <div className="flex items-center gap-6 border-b border-[#E6E1D8] text-xs font-semibold tracking-wider uppercase text-[#666666]">
        <Link href="/seller/dashboard" className="text-[#1F4D3A] border-b-2 border-[#1F4D3A] pb-3 font-bold">
          Overview
        </Link>
        <Link href="/seller/listings" className="hover:text-[#222222] pb-3 transition-colors">
          My Wardrobe ({sellerListings.length})
        </Link>
        <Link href="/seller/orders" className="hover:text-[#222222] pb-3 transition-colors">
          Orders to Dispatch
        </Link>
        <Link href="/seller/earnings" className="hover:text-[#222222] pb-3 transition-colors">
          Payout Ledger
        </Link>
      </div>

      {/* Recent Activity / Listings */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-serif-brand font-bold text-lg text-[#222222]">
            Wardrobe Inventory
          </h2>
          <Link href="/seller/listings" className="text-xs uppercase tracking-wider font-semibold text-[#1F4D3A] hover:underline">
            View All ({sellerListings.length}) →
          </Link>
        </div>

        {sellerListings.length === 0 ? (
          <div className="bg-white border border-[#E0DCD3] p-12 text-center space-y-3 rounded-sm">
            <Package className="w-8 h-8 text-[#AAAAAA] mx-auto" />
            <h3 className="font-serif-brand text-lg font-bold text-[#222222]">
              No pieces in your wardrobe studio
            </h3>
            <p className="text-xs text-[#666666] max-w-sm mx-auto">
              List quality ethnic, contemporary, or vintage garments with our 4+1 daylight media verification checklist.
            </p>
            <div className="pt-2">
              <Link href="/seller/listings/new">
                <Button variant="primary" size="md">
                  <Plus className="w-3.5 h-3.5 mr-1 text-[#C8553D]" />
                  <span>List First Piece</span>
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {sellerListings.slice(0, 6).map((item) => (
              <div key={item.id} className="bg-white border border-[#E0DCD3] p-4 flex gap-3.5 items-start rounded-sm">
                <div className="relative w-16 h-20 bg-[#F5F2EC] border border-[#E0DCD3] flex-shrink-0 overflow-hidden">
                  <Image src={item.media.frontPhoto} alt={item.title} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <ListingStatusBadge status={item.status} />
                  <h4 className="font-serif-brand font-bold text-sm text-[#222222] line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="font-mono text-xs font-bold text-[#1F4D3A]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
