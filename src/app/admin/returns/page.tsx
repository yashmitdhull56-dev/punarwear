'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, XCircle, Video, ShieldAlert, ArrowLeft, RotateCcw } from 'lucide-react';

export default function AdminReturnsReviewPage() {
  const { returns, orders, listings, resolveReturn } = useStore();
  const [selectedReturnId, setSelectedReturnId] = useState<string | null>(
    returns[0]?.id || null
  );

  const currentReturn = returns.find((r) => r.id === selectedReturnId);
  const relatedOrder = currentReturn ? orders.find((o) => o.id === currentReturn.orderId) : null;
  const originalListing = relatedOrder
    ? listings.find((l) => l.id === relatedOrder.listingId) || relatedOrder.listing
    : null;

  const [adminNotes, setAdminNotes] = useState('');
  const [sellerFault, setSellerFault] = useState(true);

  const handleApprove = () => {
    if (!currentReturn) return;
    resolveReturn(currentReturn.id, true, sellerFault, adminNotes);
    alert('Return approved. Refund issued to buyer, and return shipping handled.');
  };

  const handleReject = () => {
    if (!currentReturn) return;
    resolveReturn(currentReturn.id, false, false, adminNotes);
    alert('Return rejected. Item matches listing within standard tolerance.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Dispute Resolution
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Returns Side-by-Side Review
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Compare buyer evidence with listing&apos;s original raw daylight media to rule on return validity.
          </p>
        </div>
      </div>

      <AdminNav />

      {returns.length === 0 ? (
        <div className="bg-white rounded-2xl border border-warm p-12 text-center text-charcoal-muted text-sm">
          No return requests pending or filed.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Return Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
            {returns.map((ret) => (
              <button
                key={ret.id}
                onClick={() => setSelectedReturnId(ret.id)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-all ${
                  selectedReturnId === ret.id
                    ? 'bg-forest text-white'
                    : 'bg-white border border-warm text-charcoal hover:border-forest'
                }`}
              >
                Claim #{ret.id} ({ret.status})
              </button>
            ))}
          </div>

          {currentReturn && (
            <div className="space-y-6">
              
              {/* Claim Overview Header */}
              <div className="bg-white rounded-2xl border border-warm p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-charcoal">
                    Claim Reason: <span className="text-terracotta capitalize">{currentReturn.reason.replace(/_/g, ' ')}</span>
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold uppercase">
                    Status: {currentReturn.status}
                  </span>
                </div>
                <p className="text-xs text-charcoal-muted">
                  <strong>Buyer Notes:</strong> &ldquo;{currentReturn.notes}&rdquo;
                </p>
              </div>

              {/* Side-by-side Inspection Stage */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* LEFT: Original Listing Raw Media */}
                <div className="bg-white rounded-2xl border-2 border-forest/30 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-warm">
                    <h3 className="font-bold text-sm text-forest flex items-center gap-1.5">
                      <span>ORIGINAL LISTING MEDIA (Seller)</span>
                    </h3>
                    <span className="text-[11px] font-mono text-charcoal-muted">
                      Status: Live snapshot
                    </span>
                  </div>

                  {originalListing && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                          <Image src={originalListing.media.frontPhoto} alt="Original Front" fill className="object-cover" />
                          <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Original Front</span>
                        </div>
                        <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                          <Image src={originalListing.media.backPhoto} alt="Original Back" fill className="object-cover" />
                          <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Original Back</span>
                        </div>
                        <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                          <Image src={originalListing.media.brandTagPhoto} alt="Original Tag" fill className="object-cover" />
                          <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Original Tag</span>
                        </div>
                        <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                          <Image src={originalListing.media.flawOrProofPhoto} alt="Original Flaw" fill className="object-cover" />
                          <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Original Flaw / Proof</span>
                        </div>
                      </div>

                      {originalListing.media.naturalLightVideo && (
                        <div className="space-y-1">
                          <span className="text-[11px] font-semibold text-charcoal">Original Natural Daylight Video:</span>
                          <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-warm">
                            <video src={originalListing.media.naturalLightVideo} controls className="w-full h-full object-cover" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* RIGHT: Buyer Claim Evidence */}
                <div className="bg-white rounded-2xl border-2 border-terracotta/40 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-warm">
                    <h3 className="font-bold text-sm text-terracotta flex items-center gap-1.5">
                      <span>BUYER CLAIM EVIDENCE (Discrepancy)</span>
                    </h3>
                    <span className="text-[11px] font-mono text-charcoal-muted">
                      Uploaded at Return
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-2">
                      {currentReturn.photos.map((url, idx) => (
                        <div key={idx} className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                          <Image src={url} alt={`Claim ${idx + 1}`} fill className="object-cover" />
                          <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Buyer Photo {idx + 1}</span>
                        </div>
                      ))}
                    </div>

                    {/* Mandatory Unboxing Video */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-charcoal flex items-center gap-1">
                        <Video className="w-3.5 h-3.5 text-terracotta" />
                        <span>Mandatory Unboxing Video (Seal Verification):</span>
                      </span>
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-warm">
                        <video src={currentReturn.unboxingVideoUrl} controls className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ruling Decision Controls */}
              {currentReturn.status === 'pending' && (
                <div className="bg-white rounded-2xl border border-warm p-6 space-y-4">
                  <h3 className="font-semibold text-base text-charcoal">
                    Administrative Ruling & Settlement
                  </h3>

                  <div>
                    <label className="block text-xs font-medium text-charcoal-muted mb-1">
                      Resolution Notes:
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Add justification for approval or rejection..."
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-xs text-charcoal"
                    />
                  </div>

                  <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sellerFault}
                      onChange={(e) => setSellerFault(e.target.checked)}
                      className="accent-terracotta"
                    />
                    <span>
                      Seller Fault: Deduct return courier shipping from seller and withhold payout.
                    </span>
                  </label>

                  <div className="flex items-center gap-3 pt-2">
                    <Button
                      variant="accent"
                      size="md"
                      onClick={handleApprove}
                      className="bg-emerald-700 hover:bg-emerald-800 text-xs font-bold"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1.5" />
                      <span>Approve Return & Issue Full Refund</span>
                    </Button>

                    <Button
                      variant="danger"
                      size="md"
                      onClick={handleReject}
                      className="text-xs font-bold"
                    >
                      <XCircle className="w-4 h-4 mr-1.5" />
                      <span>Reject Return (Item Matches Description)</span>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

