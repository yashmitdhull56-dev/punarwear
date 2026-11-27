'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import { Button } from '@/components/ui/Button';
import { Users, AlertTriangle, ShieldAlert, CheckCircle2, Lock, Unlock } from 'lucide-react';

export default function AdminSellersPage() {
  const { sellers, issueSellerWarning, toggleSellerSuspension } = useStore();
  const [warningModalSellerId, setWarningModalSellerId] = useState<string | null>(null);
  const [warningReason, setWarningReason] = useState('Stock photo or undisclosed flaws reported by buyer.');

  const handleIssueWarning = () => {
    if (!warningModalSellerId) return;
    issueSellerWarning(warningModalSellerId, warningReason);
    setWarningModalSellerId(null);
    alert('Policy warning successfully issued to seller.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Seller Oversight
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Sellers & Compliance Warnings
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Monitor warnings count (3 warnings = auto suspend) and control account statuses.
          </p>
        </div>
      </div>

      <AdminNav />

      {/* Sellers Table */}
      <div className="bg-white rounded-2xl border border-warm overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF7F2] border-b border-warm text-charcoal-muted uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-4">Seller ID & Name</th>
                <th className="p-4">Pickup City</th>
                <th className="p-4">Shipping Pref</th>
                <th className="p-4">Payout Destination</th>
                <th className="p-4">Warnings (Max 3)</th>
                <th className="p-4">Account Status</th>
                <th className="p-4 text-right">Admin Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-warm">
              {sellers.map((s) => {
                const isSuspended = s.isSuspended || s.warningsCount >= 3;

                return (
                  <tr key={s.id} className="hover:bg-[#FAF7F2]/50 transition-colors">
                    <td className="p-4">
                      <strong className="text-charcoal block">{s.businessOrDisplayName}</strong>
                      <span className="font-mono text-charcoal-light text-[10px]">{s.id}</span>
                    </td>

                    <td className="p-4">
                      {s.pickupAddress.city}, {s.pickupAddress.state}
                    </td>

                    <td className="p-4">
                      <span className="bg-[#FAF7F2] border border-warm px-2 py-0.5 rounded-full text-[11px] font-medium text-charcoal">
                        {s.shippingPreference === 'seller' ? 'Seller pays (Free)' : 'Buyer pays (₹70)'}
                      </span>
                    </td>

                    <td className="p-4 font-mono text-[11px] text-charcoal">
                      {s.payoutType === 'upi' ? s.payoutUpiId : `${s.payoutBankDetails?.bankName} (${s.payoutBankDetails?.accountNumber.slice(-4)})`}
                    </td>

                    <td className="p-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold text-[11px] ${
                          s.warningsCount >= 3
                            ? 'bg-rose-100 text-rose-800'
                            : s.warningsCount > 0
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {s.warningsCount} / 3
                      </span>
                    </td>

                    <td className="p-4">
                      {isSuspended ? (
                        <span className="inline-flex items-center gap-1 text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md font-bold text-[11px]">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Suspended</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md font-medium text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Active / Good Standing</span>
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setWarningModalSellerId(s.id)}
                        className="text-[11px] bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 px-2.5 py-1 rounded-full font-medium"
                      >
                        Issue Warning (+1)
                      </button>

                      {isSuspended ? (
                        <button
                          onClick={() => toggleSellerSuspension(s.id, false)}
                          className="text-[11px] bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 px-2.5 py-1 rounded-full font-medium"
                        >
                          Unsuspend
                        </button>
                      ) : (
                        <button
                          onClick={() => toggleSellerSuspension(s.id, true, 'Administrative manual freeze')}
                          className="text-[11px] bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-300 px-2.5 py-1 rounded-full font-medium"
                        >
                          Suspend Seller
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Warning Modal */}
      {warningModalSellerId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-warm shadow-xl space-y-4">
            <h3 className="font-bold text-base text-charcoal">Issue Seller Policy Warning</h3>
            <p className="text-xs text-charcoal-muted">
              Warnings are tracked persistently. Reaching 3 warnings suspends the seller automatically.
            </p>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">
                Warning Violation Reason:
              </label>
              <textarea
                rows={3}
                value={warningReason}
                onChange={(e) => setWarningReason(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-xs text-charcoal"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setWarningModalSellerId(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={handleIssueWarning}>
                Send Warning
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

