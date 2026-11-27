'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { OrderTimeline } from '@/components/orders/OrderTimeline';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, ShieldCheck, ArrowRight, Package, Home } from 'lucide-react';

interface OrderConfirmationClientProps {
  orderId: string;
}

export default function OrderConfirmationClient({ orderId }: OrderConfirmationClientProps) {
  const { orders } = useStore();
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-brand text-2xl font-bold text-charcoal">Order not found</h2>
        <p className="text-sm text-charcoal-muted">We could not locate this order ID.</p>
        <Link href="/" className="inline-block bg-forest text-white px-5 py-2.5 rounded-full text-xs font-medium">
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 text-center space-y-4 shadow-xs">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
          Order Confirmed & Payment Held in Escrow!
        </h1>

        <p className="text-xs sm:text-sm text-charcoal-muted max-w-lg mx-auto leading-relaxed">
          Thank you! Punarwear has received your payment of <strong className="text-charcoal font-semibold">₹{order.totalAmountPaid}</strong>. Our logistics courier will pick up and verify the parcel from the seller.
        </p>

        <div className="inline-flex items-center gap-2 bg-[#FAF7F2] border border-warm px-4 py-1.5 rounded-full text-xs font-mono text-charcoal">
          <span>Order ID: {order.id}</span>
          <span>•</span>
          <span>Ref: {order.paymentId || 'pay_test_verified'}</span>
        </div>
      </div>

      {/* Order Item & Summary */}
      <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
        <h2 className="font-semibold text-base text-charcoal pb-3 border-b border-warm">
          Item Details & Delivery
        </h2>

        <div className="flex gap-4 items-center">
          <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
            <Image
              src={order.listing.media.frontPhoto}
              alt={order.listing.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm text-charcoal truncate">{order.listing.title}</h3>
            <p className="text-xs text-charcoal-muted mt-0.5">
              Size {order.listing.size} • {order.listing.condition} • {order.listing.category}
            </p>
            <p className="text-sm font-bold text-forest mt-1">
              ₹{order.itemPrice.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-warm text-xs text-charcoal-muted space-y-1">
          <p>
            <strong className="text-charcoal">Shipping To:</strong> {order.shippingAddress.fullName}, {order.shippingAddress.addressLine1}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
          </p>
          <p>
            <strong className="text-charcoal">Contact:</strong> {order.shippingAddress.phone}
          </p>
        </div>
      </div>

      {/* Order Shipment Timeline */}
      <OrderTimeline
        status={order.status}
        courierName={order.courierName}
        trackingNumber={order.trackingNumber}
        deliveredAt={order.deliveredAt}
        returnWindowEndsAt={order.returnWindowEndsAt}
      />

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/account"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-forest hover:bg-forest-hover text-white text-sm font-medium px-6 py-3 rounded-full transition-all"
        >
          <Package className="w-4 h-4" />
          <span>View in My Orders</span>
        </Link>
        <Link
          href="/browse"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-warm hover:border-forest text-charcoal text-sm font-medium px-6 py-3 rounded-full transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Continue Shopping</span>
        </Link>
      </div>
    </div>
  );
}

