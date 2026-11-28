'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import {
  TrendingUp,
  CheckSquare,
  Package,
  RotateCcw,
  ShieldAlert,
  ArrowRight,
  Sliders,
  DollarSign,
  Users,
} from 'lucide-react';

export default function AdminOverviewPage() {
  const { listings, orders, returns, sellers, settings } = useStore();

  const totalGMV = orders.reduce((acc, curr) => acc + curr.totalAmountPaid, 0);
  const totalCommissions = orders.reduce((acc, curr) => acc + curr.commissionAmount, 0);

  const pendingListings = listings.filter((l) => l.status === 'pending');
  const liveListings = listings.filter((l) => l.status === 'live');
  const pendingReturns = returns.filter((r) => r.status === 'pending');
  const eligiblePayouts = orders.filter((o) => o.status === 'payout_eligible');
  const suspendedSellers = sellers.filter((s) => s.isSuspended || s.warningsCount >= 3);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-3 border-b border-warm/80 gap-3">
        <div>
          <span className="text-[10px] tracking-widest uppercase font-semibold text-terracotta block mb-1">
            Punarwear Control Center
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-normal tracking-tight text-charcoal">
            Operations & Escrow Governance
          </h1>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-charcoal/60 bg-white border border-warm/80 px-3.5 py-1.5 rounded-sm">
          <span>Escrow Status: <strong className="text-emerald-700 font-medium">Operational</strong></span>
          <span>•</span>
          <span>All Indian Pincodes Active</span>
        </div>
      </div>

      {/* Admin Nav */}
      <AdminNav />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* GMV */}
        <div className="bg-white rounded-sm border border-warm/80 p-5 space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50 block">Gross Merchandise Value (GMV)</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-normal text-charcoal">
            ₹{totalGMV.toLocaleString('en-IN')}
          </p>
          <span className="text-[10px] text-emerald-700 font-medium tracking-wide uppercase">100% Razorpay Escrow</span>
        </div>

        {/* Commissions */}
        <div className="bg-white rounded-sm border border-warm/80 p-5 space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50 block">Platform Commission Earned</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-normal text-forest">
            ₹{totalCommissions.toLocaleString('en-IN')}
          </p>
          <span className="text-[10px] text-charcoal/50 font-mono">₹5 / ₹20 / ₹50 Tiers</span>
        </div>

        {/* Pending Queue */}
        <div className="bg-white rounded-sm border border-warm/80 p-5 space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50 block">Pending Media Reviews</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-normal text-terracotta">
            {pendingListings.length}
          </p>
          <Link href="/admin/listings" className="text-[11px] text-terracotta font-medium hover:underline block uppercase tracking-wider">
            Inspect Queue →
          </Link>
        </div>

        {/* Return Disputes */}
        <div className="bg-white rounded-sm border border-warm/80 p-5 space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-charcoal/50 block">Active Return Claims</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-normal text-charcoal">
            {pendingReturns.length}
          </p>
          <Link href="/admin/returns" className="text-[11px] text-forest font-medium hover:underline block uppercase tracking-wider">
            Review Claims →
          </Link>
        </div>
      </div>

      {/* High-priority Operation Queues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Queue 1: Listings Waiting for Approval */}
        <div className="bg-white rounded-sm border border-warm/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm/80">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">Listings Review Queue</h2>
              <p className="text-xs text-charcoal/60 font-light">4 photos + daylight video compliance check</p>
            </div>
            <Link href="/admin/listings" className="text-[11px] text-forest font-semibold uppercase tracking-wider hover:underline">
              View All ({pendingListings.length})
            </Link>
          </div>

          <div className="space-y-2">
            {pendingListings.length === 0 ? (
              <p className="text-xs text-charcoal/50 py-8 text-center font-light">
                Review queue is clear. All submissions inspected.
              </p>
            ) : (
              pendingListings.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-sm bg-[#FAF7F2]/50 border border-warm/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-medium text-charcoal truncate block">{item.title}</span>
                    <span className="text-charcoal/60 text-[11px]">
                      ₹{item.price} • {item.category} • Size {item.size}
                    </span>
                  </div>
                  <Link
                    href="/admin/listings"
                    className="bg-forest text-white text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-sm flex-shrink-0"
                  >
                    Inspect
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Queue 2: Eligible Payouts Waiting for Batching */}
        <div className="bg-white rounded-sm border border-warm/80 p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm/80">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">Payout-Eligible Orders</h2>
              <p className="text-xs text-charcoal/60 font-light">Passed 5-day return window without dispute</p>
            </div>
            <Link href="/admin/payouts" className="text-[11px] text-forest font-semibold uppercase tracking-wider hover:underline">
              Batch Payouts ({eligiblePayouts.length})
            </Link>
          </div>

          <div className="space-y-2">
            {eligiblePayouts.length === 0 ? (
              <p className="text-xs text-charcoal/50 py-8 text-center font-light">
                No orders pending payout settlement.
              </p>
            ) : (
              eligiblePayouts.map((order) => (
                <div
                  key={order.id}
                  className="p-3 rounded-sm bg-[#FAF7F2]/50 border border-warm/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-medium text-charcoal truncate block">
                      Order #{order.id.slice(-6).toUpperCase()}
                    </span>
                    <span className="text-charcoal/60 text-[11px]">
                      Net Payout: ₹{order.sellerPayoutAmount} • Item: {order.listing?.title || order.listingId}
                    </span>
                  </div>
                  <Link
                    href="/admin/payouts"
                    className="bg-terracotta text-white text-[10px] uppercase tracking-wider font-semibold px-3 py-1.5 rounded-sm flex-shrink-0"
                  >
                    Release Payout
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

