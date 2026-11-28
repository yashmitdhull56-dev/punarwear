'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useStore } from '@/lib/store';
import { OrderStatusBadge } from '@/components/ui/Badge';
import { ReturnRequestModal } from '@/components/orders/ReturnRequestModal';
import { OrderTimeline } from '@/components/orders/OrderTimeline';
import { Button } from '@/components/ui/Button';
import {
  Package,
  Heart,
  User,
  ShieldCheck,
  Store,
  Plus,
  LayoutDashboard,
  Truck,
  CreditCard,
  LogOut,
  ArrowRight,
  List,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { isAdminEmail } from '@/lib/auth-helpers';

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'orders' ? 'orders' : 'overview';
  const becomeSellerPrompt = searchParams.get('becomeSeller') === '1';

  const { orders, currentUserId, requestReturn } = useStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'orders'>(initialTab);
  const [selectedOrderForReturn, setSelectedOrderForReturn] = useState<string | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isSeller, setIsSeller] = useState(false);
  const [activatingSeller, setActivatingSeller] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUserEmail(localStorage.getItem('punarwear_user_email'));
      setIsSeller(localStorage.getItem('punarwear_is_seller') === 'true');
    }
    if (isSupabaseConfigured()) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
          setUserEmail(data.session.user.email || null);
          const sellerMeta = Boolean(data.session.user.user_metadata?.is_seller);
          if (sellerMeta) setIsSeller(true);
        }
      });
    }
  }, []);

  const isAdmin = isAdminEmail(userEmail);
  const myOrders = orders.filter((o) => o.buyerId === currentUserId || !o.buyerId || o.buyerId === 'usr_guest');

  const handleActivateSeller = async () => {
    setActivatingSeller(true);
    try {
      if (isSupabaseConfigured()) {
        await supabase.auth.updateUser({ data: { is_seller: true } });
      }
      localStorage.setItem('punarwear_is_seller', 'true');
      setIsSeller(true);
    } finally {
      setActivatingSeller(false);
    }
  };

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) await supabase.auth.signOut();
    localStorage.removeItem('punarwear_user_email');
    localStorage.removeItem('punarwear_is_seller');
    window.location.href = '/';
  };

  const handleReturnSubmit = (data: {
    orderId: string;
    reason: any;
    notes: string;
    photos: string[];
    unboxingVideoUrl: string;
  }) => {
    requestReturn(data);
    alert('Return claim submitted. Punarwear will review your unboxing video.');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      {/* Header Profile Card */}
      <div className="bg-white border border-[#E0DCD3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-sm bg-[#1F4D3A] text-white flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-serif-brand text-xl sm:text-2xl font-bold text-[#222222] truncate">
                {userEmail ? userEmail.split('@')[0] : 'Your Account'}
              </h1>
              <span className="text-[10px] uppercase tracking-wider font-semibold bg-[#EBF3EF] text-[#1F4D3A] px-2 py-0.5 rounded-[2px]">
                {isAdmin ? 'Admin' : isSeller ? 'Seller & Buyer' : 'Buyer'}
              </span>
            </div>
            <p className="text-xs text-[#777777] truncate">{userEmail || 'Signed in'}</p>
          </div>
        </div>

        <button
          onClick={handleSignOut}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C8553D] hover:text-[#B24731] border border-[#E0DCD3] px-4 py-2 rounded-sm self-start sm:self-center transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs: Overview | My Orders */}
      <div className="flex items-center gap-6 border-b border-[#E6E1D8] text-xs uppercase tracking-wider font-semibold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 border-b-2 transition-colors ${
            activeTab === 'overview'
              ? 'text-[#1F4D3A] border-[#1F4D3A]'
              : 'text-[#888888] border-transparent hover:text-[#222222]'
          }`}
        >
          Account Overview
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 border-b-2 flex items-center gap-1.5 transition-colors ${
            activeTab === 'orders'
              ? 'text-[#1F4D3A] border-[#1F4D3A]'
              : 'text-[#888888] border-transparent hover:text-[#222222]'
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>My Orders ({myOrders.length})</span>
        </button>
        <Link
          href="/wishlist"
          className="pb-3 border-b-2 border-transparent text-[#888888] hover:text-[#222222] flex items-center gap-1.5 transition-colors"
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Wishlist</span>
        </Link>
      </div>

      {activeTab === 'overview' ? (
        <div className="space-y-8">
          {/* Admin Panel Card — ONLY for yashmitdhull01@gmail.com */}
          {isAdmin && (
            <div className="bg-[#1A3328] text-white p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#C8553D] font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Administrator</span>
                </div>
                <h2 className="font-serif-brand text-xl">Admin Control Center</h2>
                <p className="text-xs text-white/60">Approve pending listings, manage orders, returns, and payouts.</p>
              </div>
              <div className="flex gap-2.5">
                <Link
                  href="/admin/listings"
                  className="bg-[#C8553D] hover:bg-[#B24731] text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-sm transition-colors"
                >
                  Review Queue
                </Link>
                <Link
                  href="/admin"
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider px-4 py-2.5 rounded-sm transition-colors"
                >
                  Overview
                </Link>
              </div>
            </div>
          )}

          {/* Buyer Quick Cards (Amazon-style) */}
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#888888] mb-3">
              Shopping &amp; Orders
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => setActiveTab('orders')}
                className="bg-white border border-[#E0DCD3] hover:border-[#1F4D3A] p-5 rounded-sm text-left transition-colors flex items-start gap-3.5"
              >
                <Package className="w-5 h-5 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#222222]">Your Orders</h3>
                  <p className="text-xs text-[#777777] mt-0.5">Track packages or request a 5-day return</p>
                </div>
              </button>

              <Link
                href="/wishlist"
                className="bg-white border border-[#E0DCD3] hover:border-[#1F4D3A] p-5 rounded-sm transition-colors flex items-start gap-3.5"
              >
                <Heart className="w-5 h-5 text-[#C8553D] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#222222]">Saved Wishlist</h3>
                  <p className="text-xs text-[#777777] mt-0.5">Items you saved for later</p>
                </div>
              </Link>

              <Link
                href="/browse"
                className="bg-white border border-[#E0DCD3] hover:border-[#1F4D3A] p-5 rounded-sm transition-colors flex items-start gap-3.5"
              >
                <ArrowRight className="w-5 h-5 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#222222]">Explore Catalog</h3>
                  <p className="text-xs text-[#777777] mt-0.5">Browse verified pre-owned fashion</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Seller Studio Section — ONLY shown if Seller */}
          {isSeller ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F4D3A]">
                  Seller Studio
                </h2>
                <Link
                  href="/seller/dashboard"
                  className="text-[11px] font-semibold uppercase tracking-wider text-[#1F4D3A] hover:underline"
                >
                  Open Full Studio →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Link
                  href="/seller/listings/new"
                  className="bg-[#1F4D3A] text-white p-5 rounded-sm hover:bg-[#163B2C] transition-colors flex items-start gap-3"
                >
                  <Plus className="w-5 h-5 text-[#C8553D] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold">List a Garment</h3>
                    <p className="text-xs text-white/70 mt-0.5">Add item for review</p>
                  </div>
                </Link>

                <Link
                  href="/seller/listings"
                  className="bg-white border border-[#E0DCD3] hover:border-[#1F4D3A] p-5 rounded-sm transition-colors flex items-start gap-3"
                >
                  <List className="w-5 h-5 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#222222]">My Listings</h3>
                    <p className="text-xs text-[#777777] mt-0.5">Live &amp; pending items</p>
                  </div>
                </Link>

                <Link
                  href="/seller/orders"
                  className="bg-white border border-[#E0DCD3] hover:border-[#1F4D3A] p-5 rounded-sm transition-colors flex items-start gap-3"
                >
                  <Truck className="w-5 h-5 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#222222]">Orders to Ship</h3>
                    <p className="text-xs text-[#777777] mt-0.5">Courier &amp; pickup status</p>
                  </div>
                </Link>

                <Link
                  href="/seller/onboarding"
                  className="bg-white border border-[#E0DCD3] hover:border-[#1F4D3A] p-5 rounded-sm transition-colors flex items-start gap-3"
                >
                  <CreditCard className="w-5 h-5 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#222222]">Payout &amp; Pickup</h3>
                    <p className="text-xs text-[#777777] mt-0.5">UPI / Bank &amp; address</p>
                  </div>
                </Link>
              </div>
            </div>
          ) : (
            <div className={`bg-white border p-6 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              becomeSellerPrompt ? 'border-[#C8553D] ring-1 ring-[#C8553D]/20' : 'border-[#E0DCD3]'
            }`}>
              <div className="flex items-start gap-3.5">
                <Store className="w-5 h-5 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#222222]">Want to sell your pre-owned clothes?</h3>
                  <p className="text-xs text-[#777777] mt-0.5">
                    Enable your Seller Studio to list garments with doorstep courier pickup.
                  </p>
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={handleActivateSeller}
                isLoading={activatingSeller}
              >
                Activate Seller Account
              </Button>
            </div>
          )}
        </div>
      ) : (
        /* Orders List */
        <div className="space-y-4">
          {myOrders.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#E0DCD3] p-8 space-y-3 rounded-sm">
              <Package className="w-8 h-8 text-[#AAAAAA] mx-auto" />
              <h3 className="font-serif-brand text-lg font-bold text-[#222222]">No orders placed yet</h3>
              <p className="text-xs text-[#666666] max-w-sm mx-auto">
                Browse curated pre-owned garments protected by 5-day platform escrow.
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
              const isExpanded = expandedOrderId === ord.id;
              const isReturnEligible = ord.status === 'delivered' || ord.status === 'return_window';

              return (
                <div
                  key={ord.id}
                  className="bg-white border border-[#E0DCD3] overflow-hidden rounded-sm"
                >
                  <div className="p-4 sm:p-5 bg-[#FAF7F2]/60 border-b border-[#E6E1D8] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#888888] block">Order ID</span>
                        <span className="font-mono font-bold text-[#222222]">{ord.id}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#888888] block">Total</span>
                        <span className="font-mono font-bold text-[#1F4D3A]">₹{ord.totalAmountPaid.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <OrderStatusBadge status={ord.status} />
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <div className="flex gap-4 items-center">
                      <div className="relative w-16 h-20 overflow-hidden border border-[#E6E1D8] bg-[#FAF7F2] flex-shrink-0 rounded-sm">
                        <Image
                          src={ord.listing.media.frontPhoto}
                          alt={ord.listing.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-1">
                        <Link
                          href={`/product/${ord.listing.id}`}
                          className="font-serif-brand font-bold text-sm text-[#222222] hover:text-[#1F4D3A]"
                        >
                          {ord.listing.title}
                        </Link>
                        <p className="text-xs text-[#666666]">
                          Size {ord.listing.size} • {ord.listing.condition}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setExpandedOrderId(isExpanded ? null : ord.id)}
                      >
                        {isExpanded ? 'Hide Tracking' : 'Track Order'}
                      </Button>

                      {isReturnEligible && (
                        <Button
                          variant="accent"
                          size="sm"
                          onClick={() => setSelectedOrderForReturn(ord.id)}
                        >
                          Request Return
                        </Button>
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-5 sm:p-6 bg-[#FAF7F2]/40 border-t border-[#E6E1D8]">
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
      )}

      {selectedOrderForReturn && (
        <ReturnRequestModal
          isOpen={true}
          orderId={selectedOrderForReturn}
          onClose={() => setSelectedOrderForReturn(null)}
          onSubmit={handleReturnSubmit}
        />
      )}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <AccountContent />
    </Suspense>
  );
}
