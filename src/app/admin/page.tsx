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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 gap-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Punarwear Control Room
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Platform Operations & Escrow
          </h1>
        </div>
        <div className="flex items-center gap-2 text-xs text-charcoal-muted bg-white border border-warm px-3.5 py-1.5 rounded-full">
          <span>Escrow Status: <strong className="text-emerald-700">Healthy</strong></span>
          <span>•</span>
          <span>All Indian Pin Codes Active</span>
        </div>
      </div>

      {/* Admin Nav */}
      <AdminNav />

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* GMV */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-1">
          <span className="text-xs text-charcoal-muted">Gross Merchandise Value (GMV)</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            ₹{totalGMV.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-emerald-700 font-medium">100% Razorpay Escrow</span>
        </div>

        {/* Commissions */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-1">
          <span className="text-xs text-charcoal-muted">Platform Commission Earned</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-forest">
            ₹{totalCommissions.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-charcoal-muted">Based on ₹5, ₹20, ₹50 tiers</span>
        </div>

        {/* Pending Queue */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-1">
          <span className="text-xs text-charcoal-muted">Pending Raw Media Reviews</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-terracotta">
            {pendingListings.length}
          </p>
          <Link href="/admin/listings" className="text-[11px] text-terracotta font-semibold hover:underline">
            Inspect Queue →
          </Link>
        </div>

        {/* Return Disputes */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-1">
          <span className="text-xs text-charcoal-muted">Active Return Claims</span>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            {pendingReturns.length}
          </p>
          <Link href="/admin/returns" className="text-[11px] text-forest font-semibold hover:underline">
            Side-by-side Review →
          </Link>
        </div>
      </div>

      {/* High-priority Operation Queues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Queue 1: Listings Waiting for Approval */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm">
            <div>
              <h2 className="font-semibold text-base text-charcoal">Listings Review Queue</h2>
              <p className="text-xs text-charcoal-muted">Requires 4 photos + 1 natural daylight video check</p>
            </div>
            <Link href="/admin/listings" className="text-xs text-forest font-semibold hover:underline">
              View All ({pendingListings.length})
            </Link>
          </div>

          <div className="space-y-3">
            {pendingListings.length === 0 ? (
              <p className="text-xs text-charcoal-muted py-6 text-center">
                Review queue is clear! All submissions inspected.
              </p>
            ) : (
              pendingListings.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-[#FAF7F2] border border-warm flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-bold text-charcoal truncate block">{item.title}</span>
                    <span className="text-charcoal-muted text-[11px]">
                      ₹{item.price} • {item.category} • Size {item.size}
                    </span>
                  </div>
                  <Link
                    href="/admin/listings"
                    className="bg-forest text-white text-[11px] font-medium px-3 py-1.5 rounded-full flex-shrink-0"
                  >
                    Inspect
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Queue 2: Eligible Payouts Waiting for Batching */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm">
            <div>
              <h2 className="font-semibold text-base text-charcoal">Payout-Eligible Orders</h2>
              <p className="text-xs text-charcoal-muted">Passed 5-day return window without dispute</p>
            </div>
            <Link href="/admin/payouts" className="text-xs text-forest font-semibold hover:underline">
              Batch Payouts ({eligiblePayouts.length})
            </Link>
          </div>

          <div className="space-y-3">
            {eligiblePayouts.length === 0 ? (
              <p className="text-xs text-charcoal-muted py-6 text-center">
                No orders waiting for payout release at this moment.
              </p>
            ) : (
              eligiblePayouts.map((ord) => (
                <div
                  key={ord.id}
                  className="p-3 rounded-xl bg-[#FAF7F2] border border-warm flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-charcoal">Order #{ord.id}</span>
                    <span className="block text-forest font-semibold">
                      Payout: ₹{ord.sellerPayoutAmount}
                    </span>
                  </div>
                  <Link
                    href="/admin/payouts"
                    className="bg-forest text-white text-[11px] font-medium px-3 py-1.5 rounded-full"
                  >
                    Mark Paid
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

