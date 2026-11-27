'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import { Button } from '@/components/ui/Button';
import { Download, CheckCircle2, CreditCard, DollarSign } from 'lucide-react';

export default function AdminPayoutsPage() {
  const { orders, markPayoutAsPaid, sellers } = useStore();
  const [filter, setFilter] = useState<'eligible' | 'paid' | 'all'>('eligible');
  const [refModalOrderId, setRefModalOrderId] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState('UTR_84719203');

  const displayedOrders = orders.filter((o) => {
    if (filter === 'eligible') return o.status === 'payout_eligible';
    if (filter === 'paid') return o.status === 'paid_out';
    return true;
  });

  const eligibleOrders = orders.filter((o) => o.status === 'payout_eligible');
  const totalEligibleAmount = eligibleOrders.reduce((acc, curr) => acc + curr.sellerPayoutAmount, 0);

  const handleExportCSV = () => {
    if (eligibleOrders.length === 0) {
      alert('No payout-eligible orders to export.');
      return;
    }

    const headers = ['Order ID', 'Item Price', 'Commission', 'Shipping Deduction', 'Net Payout (INR)', 'Seller Payout Mode', 'Destination Details'];
    const rows = eligibleOrders.map((ord) => [
      ord.id,
      ord.itemPrice,
      ord.commissionAmount,
      ord.shippingPaidBy === 'seller' ? ord.shippingFee : 0,
      ord.sellerPayoutAmount,
      'UPI / Bank',
      'Confidential Destination',
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `punarwear_payout_batch_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const confirmMarkPaid = () => {
    if (!refModalOrderId || !referenceId.trim()) return;
    markPayoutAsPaid(refModalOrderId, referenceId.trim());
    setRefModalOrderId(null);
    alert(`Order ${refModalOrderId} marked as paid out with reference ${referenceId}!`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Financial Settlement
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Seller Payouts & Transfers
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Orders that cleared the 5-day return window. Settle via Razorpay Route or Bank UTR.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleExportCSV}
          className="text-xs font-semibold flex items-center gap-1.5 w-fit"
        >
          <Download className="w-4 h-4 text-forest" />
          <span>Export Batch CSV</span>
        </Button>
      </div>

      <AdminNav />

      {/* KPI Box */}
      <div className="bg-white rounded-2xl border border-warm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
        <div>
          <span className="text-xs text-charcoal-muted">Ready for Immediate Payout</span>
          <p className="font-serif-brand text-3xl font-bold text-forest mt-0.5">
            ₹{totalEligibleAmount.toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-charcoal-muted">{eligibleOrders.length} orders cleared 5-day inspection</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => setFilter('eligible')}
            className={`px-3 py-1.5 rounded-full font-medium ${
              filter === 'eligible' ? 'bg-forest text-white' : 'bg-[#FAF7F2] border border-warm text-charcoal'
            }`}
          >
            Eligible ({eligibleOrders.length})
          </button>
          <button
            onClick={() => setFilter('paid')}
            className={`px-3 py-1.5 rounded-full font-medium ${
              filter === 'paid' ? 'bg-forest text-white' : 'bg-[#FAF7F2] border border-warm text-charcoal'
            }`}
          >
            Paid Out ({orders.filter((o) => o.status === 'paid_out').length})
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-full font-medium ${
              filter === 'all' ? 'bg-forest text-white' : 'bg-[#FAF7F2] border border-warm text-charcoal'
            }`}
          >
            All Orders ({orders.length})
          </button>
        </div>
      </div>

      {/* Payouts Table */}
      <div className="bg-white rounded-2xl border border-warm overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF7F2] border-b border-warm text-charcoal-muted uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-4">Order ID & Date</th>
                <th className="p-4">Item Title</th>
                <th className="p-4">Price</th>
                <th className="p-4">Commission</th>
                <th className="p-4">Shipping Deduct</th>
                <th className="p-4">Net Payout</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Settlement Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm">
              {displayedOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-charcoal-muted">
                    No orders under this filter.
                  </td>
                </tr>
              ) : (
                displayedOrders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-[#FAF7F2]/50 transition-colors">
                    <td className="p-4">
                      <span className="font-bold text-charcoal font-mono block">{ord.id}</span>
                      <span className="text-charcoal-muted text-[10px]">
                        {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </td>

                    <td className="p-4 max-w-[180px] truncate">
                      <strong className="text-charcoal block truncate">{ord.listing.title}</strong>
                      <span className="text-charcoal-muted text-[10px]">Size {ord.listing.size}</span>
                    </td>

                    <td className="p-4 font-medium">₹{ord.itemPrice}</td>
                    <td className="p-4 text-terracotta">-₹{ord.commissionAmount}</td>
                    <td className="p-4 text-charcoal-muted">
                      {ord.shippingPaidBy === 'seller' ? `-₹${ord.shippingFee}` : '₹0'}
                    </td>

                    <td className="p-4">
                      <strong className="text-forest text-sm font-bold">
                        ₹{ord.sellerPayoutAmount.toLocaleString('en-IN')}
                      </strong>
                    </td>

                    <td className="p-4">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                          ord.payoutStatus === 'paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : ord.payoutStatus === 'eligible'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-neutral-100 text-neutral-700'
                        }`}
                      >
                        {ord.payoutStatus}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      {ord.status === 'payout_eligible' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setRefModalOrderId(ord.id);
                            setReferenceId(`UTR_${Date.now().toString().slice(-8)}`);
                          }}
                          className="text-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                          <span>Mark Paid</span>
                        </Button>
                      )}
                      {ord.status === 'paid_out' && (
                        <span className="font-mono text-[10px] text-charcoal-muted">
                          Ref: {ord.payoutReferenceId || 'UTR_PAID'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mark Paid Modal */}
      {refModalOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-warm shadow-xl space-y-4">
            <h3 className="font-bold text-base text-charcoal">Record Payout Settlement</h3>
            <p className="text-xs text-charcoal-muted">
              Enter the bank UTR reference or Razorpay Route transfer ID for Order #{refModalOrderId}:
            </p>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">
                Transaction / UTR Reference ID:
              </label>
              <input
                type="text"
                value={referenceId}
                onChange={(e) => setReferenceId(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-xs text-charcoal font-mono"
                required
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setRefModalOrderId(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={confirmMarkPaid}>
                Confirm Paid
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
