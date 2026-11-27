'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import { OrderStatus } from '@/types';
import { OrderStatusBadge } from '@/components/ui/Badge';
import { Truck, CheckCircle2, RotateCcw } from 'lucide-react';

export default function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore();

  const statuses: OrderStatus[] = [
    'placed',
    'paid',
    'pickup_scheduled',
    'picked_up',
    'delivered',
    'return_window',
    'payout_eligible',
    'paid_out',
    'return_requested',
    'return_approved',
    'return_rejected',
    'refunded',
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Operations & Logistics
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Orders & Shipping Overrides
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Admin manual controls for pickup scheduling, delivery marks, and escrow status advancement.
          </p>
        </div>
      </div>

      <AdminNav />

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-warm overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF7F2] border-b border-warm text-charcoal-muted uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-4">Order ID & Date</th>
                <th className="p-4">Item Details</th>
                <th className="p-4">Buyer City</th>
                <th className="p-4">Courier & AWB</th>
                <th className="p-4">Financials (GMV / Payout)</th>
                <th className="p-4">Current Status</th>
                <th className="p-4 text-right">Manual Status Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#FAF7F2]/50 transition-colors">
                  <td className="p-4">
                    <span className="font-bold text-charcoal block font-mono">{ord.id}</span>
                    <span className="text-charcoal-muted text-[10px]">
                      {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                    </span>
                  </td>

                  <td className="p-4">
                    <strong className="text-charcoal block truncate max-w-[180px]">{ord.listing.title}</strong>
                    <span className="text-charcoal-muted text-[11px]">Size {ord.listing.size}</span>
                  </td>

                  <td className="p-4">
                    {ord.shippingAddress.city}, {ord.shippingAddress.state}
                  </td>

                  <td className="p-4 font-mono text-[11px]">
                    <span className="block text-forest font-medium">{ord.courierName}</span>
                    <span className="text-charcoal-light text-[10px]">{ord.trackingNumber}</span>
                  </td>

                  <td className="p-4">
                    <div className="space-y-0.5">
                      <span className="block font-bold text-charcoal">Total: ₹{ord.totalAmountPaid}</span>
                      <span className="block text-forest text-[11px]">
                        Seller Payout: ₹{ord.sellerPayoutAmount}
                      </span>
                    </div>
                  </td>

                  <td className="p-4">
                    <OrderStatusBadge status={ord.status} />
                  </td>

                  <td className="p-4 text-right">
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-white border border-warm rounded-lg p-1.5 text-xs text-charcoal font-medium focus:border-forest"
                    >
                      {statuses.map((st) => (
                        <option key={st} value={st}>
                          {st.replace('_', ' ')}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

