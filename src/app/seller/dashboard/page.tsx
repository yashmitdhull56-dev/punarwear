'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { ListingStatusBadge, OrderStatusBadge } from '@/components/ui/Badge';
import {
  Store,
  PlusCircle,
  Package,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Settings,
  ChevronRight,
  Eye,
  ShieldAlert,
} from 'lucide-react';

export default function SellerDashboardPage() {
  const { sellers, listings, orders, currentUserId } = useStore();
  const currentSeller = sellers[0];

  const sellerListings = listings.filter((l) => l.sellerId === currentSeller?.id || l.sellerId === 'seller_001');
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Suspension Alert if applicable */}
      {isSuspended && (
        <div className="bg-rose-50 border-2 border-rose-400 rounded-2xl p-5 text-rose-900 flex items-start gap-3.5 shadow-sm">
          <ShieldAlert className="w-6 h-6 text-rose-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h3 className="font-bold text-base text-rose-800">
              Account Suspended: 3 Policy Warnings Received
            </h3>
            <p className="text-xs sm:text-sm text-rose-700 leading-relaxed">
              {currentSeller?.suspensionReason ||
                'Your selling privileges have been temporarily frozen due to repeated non-compliance with raw daylight media or contact information rules. Contact support@punarwear.in to appeal.'}
            </p>
          </div>
        </div>
      )}

      {/* Warning Counter Banner */}
      {!isSuspended && warningsCount > 0 && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 text-amber-900 flex items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-700 flex-shrink-0" />
            <span>
              <strong>Warning Notice:</strong> You have received {warningsCount} of 3 maximum policy warnings. Reaching 3 warnings results in automatic account suspension.
            </span>
          </div>
          <span className="font-bold font-mono text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full flex-shrink-0">
            {warningsCount}/3 Warnings
          </span>
        </div>
      )}

      {/* Header Profile Summary */}
      <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-forest text-white flex items-center justify-center font-bold text-xl font-serif-brand shadow-sm">
            PV
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif-brand text-2xl font-bold text-charcoal">
                {currentSeller?.businessOrDisplayName || 'Priya Verma'}
              </h1>
              <span className="text-xs font-semibold bg-forest-light text-forest px-2.5 py-0.5 rounded-full border border-forest/20">
                Verified Seller Studio
              </span>
            </div>
            <p className="text-xs text-charcoal-muted mt-0.5">
              Pickup from {currentSeller?.pickupAddress.city} • Shipping:{' '}
              <strong className="text-forest">
                {currentSeller?.shippingPreference === 'seller' ? 'I pay' : 'Buyer pays'}
              </strong>{' '}
              • UPI Payout Active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/seller/onboarding"
            className="p-2 text-charcoal-muted hover:text-charcoal bg-[#FAF7F2] border border-warm rounded-full transition-colors"
            title="Configure Pickup & Payout"
          >
            <Settings className="w-4 h-4" />
          </Link>
          <Link
            href="/seller/listings/new"
            className="inline-flex items-center gap-1.5 bg-forest hover:bg-forest-hover text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm transition-all"
          >
            <PlusCircle className="w-4 h-4 text-terracotta" />
            <span>List New Garment</span>
          </Link>
        </div>
      </div>

      {/* Financial Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Pending */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-charcoal-muted">
            <span className="font-medium">Escrow Pending</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            ₹{pendingEarnings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">In 5-day buyer inspection window</p>
        </div>

        {/* Eligible */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-forest">
            <span className="font-medium">Payout Eligible</span>
            <CheckCircle2 className="w-4 h-4 text-forest" />
          </div>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-forest">
            ₹{eligibleEarnings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">Inspection passed; queuing for bank batch</p>
        </div>

        {/* Paid */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-charcoal-muted">
            <span className="font-medium">Total Paid Out</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            ₹{paidEarnings.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">Transferred directly to UPI / Bank</p>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Recent Listings Card */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm">
            <div>
              <h2 className="font-semibold text-base text-charcoal">My Listings</h2>
              <p className="text-xs text-charcoal-muted">
                {liveCount} Live • {pendingCount} Under Review • {soldCount} Sold
              </p>
            </div>
            <Link
              href="/seller/listings"
              className="text-xs text-forest hover:underline font-semibold flex items-center gap-1"
            >
              <span>Manage All ({sellerListings.length})</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {sellerListings.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#FAF7F2] border border-warm/80"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-white flex-shrink-0 border border-warm">
                    <Image src={item.media.frontPhoto} alt={item.title} fill className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold text-charcoal truncate">{item.title}</h4>
                    <p className="text-[11px] text-charcoal-muted mt-0.5">
                      ₹{item.price} • Size {item.size}
                    </p>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <ListingStatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Orders to Ship Card */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm">
            <div>
              <h2 className="font-semibold text-base text-charcoal">Orders to Ship</h2>
              <p className="text-xs text-charcoal-muted">Doorstep courier pickup updates</p>
            </div>
            <Link
              href="/seller/orders"
              className="text-xs text-forest hover:underline font-semibold flex items-center gap-1"
            >
              <span>View Shipments</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {sellerOrders.length === 0 ? (
              <p className="text-xs text-charcoal-muted py-6 text-center">
                No orders pending shipment right now.
              </p>
            ) : (
              sellerOrders.slice(0, 3).map((ord) => (
                <div
                  key={ord.id}
                  className="p-3 rounded-xl bg-[#FAF7F2] border border-warm/80 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-charcoal">Order #{ord.id}</span>
                    <p className="text-charcoal-muted text-[11px]">
                      Payout: <strong className="text-forest">₹{ord.sellerPayoutAmount}</strong>
                    </p>
                  </div>
                  <OrderStatusBadge status={ord.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

