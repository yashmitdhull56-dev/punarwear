'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { ArrowLeft, Clock, CheckCircle2, TrendingUp, DollarSign, ShieldCheck } from 'lucide-react';

export default function SellerEarningsPage() {
  const { sellers, listings, orders } = useStore();
  const currentSeller = sellers[0];

  const sellerListings = listings.filter((l) => l.sellerId === currentSeller?.id || l.sellerId === 'seller_001');
  const sellerOrders = orders.filter((o) => sellerListings.some((l) => l.id === o.listingId));

  const pendingPayouts = sellerOrders.filter(
    (o) => o.status !== 'payout_eligible' && o.status !== 'paid_out' && o.status !== 'refunded'
  );
  const eligiblePayouts = sellerOrders.filter((o) => o.status === 'payout_eligible');
  const paidPayouts = sellerOrders.filter((o) => o.status === 'paid_out');

  const pendingSum = pendingPayouts.reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);
  const eligibleSum = eligiblePayouts.reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);
  const paidSum = paidPayouts.reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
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
            Payout & Earnings Accounting
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Transparent breakdown of your earnings, platform commissions, and payout releases.
          </p>
        </div>
        <div className="text-xs font-mono bg-white border border-warm px-3 py-1.5 rounded-full">
          Payout to: <strong className="text-forest">{currentSeller?.payoutUpiId || 'UPI / Bank'}</strong>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
          <span className="text-xs text-charcoal-muted flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>Escrow In-Inspection</span>
          </span>
          <p className="font-serif-brand text-2xl font-bold text-charcoal">
            ₹{pendingSum.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">5-day buyer inspection in progress</p>
        </div>

        <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
          <span className="text-xs text-forest flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-forest" />
            <span>Ready for Payout</span>
          </span>
          <p className="font-serif-brand text-2xl font-bold text-forest">
            ₹{eligibleSum.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">Cleared return window; transfer scheduled</p>
        </div>

        <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
          <span className="text-xs text-charcoal-muted flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span>Completed Payouts</span>
          </span>
          <p className="font-serif-brand text-2xl font-bold text-charcoal">
            ₹{paidSum.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">Settled to your verified account</p>
        </div>
      </div>

      {/* Transparent Formula Reminder */}
      <div className="bg-forest-light border border-forest/20 rounded-2xl p-5 text-xs text-forest space-y-2">
        <h3 className="font-bold text-sm text-forest flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          <span>Punarwear Guaranteed Payout Formula:</span>
        </h3>
        <p className="font-mono text-xs bg-white/70 p-2.5 rounded-lg border border-forest/15 text-charcoal">
          Seller Payout = Item Price - Platform Commission - Shipping (if &ldquo;I pay&rdquo; selected) - Return Shipping (if approved return was seller fault)
        </p>
        <p className="text-[11px] text-forest/80">
          Commission tiers: Below ₹100 = ₹5 • ₹100 to ₹500 = ₹20 • Above ₹500 = ₹50. Zero listing fees!
        </p>
      </div>

      {/* Orders Earnings Table */}
      <div className="bg-white rounded-2xl border border-warm overflow-hidden">
        <div className="p-4 border-b border-warm bg-[#FAF7F2] font-semibold text-xs text-charcoal">
          All Orders Ledger
        </div>

        <div className="divide-y divide-warm text-xs">
          {sellerOrders.length === 0 ? (
            <p className="p-8 text-center text-charcoal-muted">No completed orders yet.</p>
          ) : (
            sellerOrders.map((ord) => (
              <div key={ord.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="font-bold text-charcoal">Order #{ord.id}</span>
                  <p className="text-charcoal-muted text-[11px] mt-0.5 truncate max-w-sm">
                    {ord.listing.title} (Size {ord.listing.size})
                  </p>
                  <p className="text-[10px] text-charcoal-light mt-0.5">
                    Item Price: ₹{ord.itemPrice} | Commission: -₹{ord.commissionAmount} | Status: {ord.status}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-base font-bold text-forest">
                    ₹{ord.sellerPayoutAmount.toLocaleString('en-IN')}
                  </span>
                  <span className="block text-[11px] text-charcoal-muted capitalize">
                    Payout: <strong>{ord.payoutStatus}</strong>
                  </span>
                  {ord.payoutReferenceId && (
                    <span className="block text-[10px] font-mono text-charcoal-light">
                      Ref: {ord.payoutReferenceId}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

