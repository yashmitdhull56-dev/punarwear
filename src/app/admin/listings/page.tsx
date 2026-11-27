'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import { ListingStatus } from '@/types';
import { ListingStatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, XCircle, AlertTriangle, Video, Eye, ShieldAlert } from 'lucide-react';

export default function AdminListingsQueuePage() {
  const { listings, updateListingStatus, issueSellerWarning, sellers } = useStore();
  const [filter, setFilter] = useState<'pending' | 'live' | 'all'>('pending');
  const [rejectModalListingId, setRejectModalListingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('Poor lighting / filters detected in media checklist.');
  const [sendWarningWithReject, setSendWarningWithReject] = useState(false);

  const displayedListings = listings.filter((l) => {
    if (filter === 'all') return true;
    return l.status === filter;
  });

  const handleApprove = (id: string) => {
    updateListingStatus(id, 'live');
    alert(`Listing ${id} approved and is now live on the marketplace!`);
  };

  const handleRemove24h = (id: string, sellerId: string) => {
    const reason = prompt('Specify reason for 24-hour administrative removal:');
    if (!reason) return;

    updateListingStatus(id, 'removed', reason);
    issueSellerWarning(sellerId, `Listing removed within 24h: ${reason}`);
    alert(`Listing removed and policy warning issued to seller.`);
  };

  const confirmReject = () => {
    if (!rejectModalListingId) return;
    const item = listings.find((l) => l.id === rejectModalListingId);

    updateListingStatus(rejectModalListingId, 'rejected', rejectReason);

    if (sendWarningWithReject && item) {
      issueSellerWarning(item.sellerId, `Listing rejected: ${rejectReason}`);
    }

    setRejectModalListingId(null);
    alert('Listing rejected.');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Quality Assurance
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Listing Review Queue
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Verify minimum 4 photos + 1 daylight video. Reject filter-heavy media or contact attempts.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-2 bg-white border border-warm p-1 rounded-full text-xs font-medium">
          <button
            onClick={() => setFilter('pending')}
            className={`px-3 py-1 rounded-full ${
              filter === 'pending' ? 'bg-forest text-white' : 'text-charcoal hover:bg-[#FAF7F2]'
            }`}
          >
            Pending ({listings.filter((l) => l.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('live')}
            className={`px-3 py-1 rounded-full ${
              filter === 'live' ? 'bg-forest text-white' : 'text-charcoal hover:bg-[#FAF7F2]'
            }`}
          >
            Live ({listings.filter((l) => l.status === 'live').length})
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full ${
              filter === 'all' ? 'bg-forest text-white' : 'text-charcoal hover:bg-[#FAF7F2]'
            }`}
          >
            All ({listings.length})
          </button>
        </div>
      </div>

      <AdminNav />

      {/* Listings Table / Cards */}
      <div className="space-y-4">
        {displayedListings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-warm p-12 text-center text-charcoal-muted text-sm">
            No listings found under &ldquo;{filter}&rdquo; filter.
          </div>
        ) : (
          displayedListings.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-warm p-5 space-y-4 shadow-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-warm gap-2">
                <div className="flex items-center gap-3">
                  <ListingStatusBadge status={item.status} />
                  <span className="font-mono text-xs font-bold text-charcoal">{item.id}</span>
                  <span className="text-xs text-charcoal-muted">Seller ID: {item.sellerId}</span>
                </div>
                <span className="text-xs text-charcoal-muted">
                  Submitted {new Date(item.createdAt).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Media Preview (5 cols) */}
                <div className="md:col-span-5 space-y-2">
                  <div className="grid grid-cols-4 gap-1.5">
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                      <Image src={item.media.frontPhoto} alt="Front" fill className="object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Front</span>
                    </div>
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                      <Image src={item.media.backPhoto} alt="Back" fill className="object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Back</span>
                    </div>
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                      <Image src={item.media.brandTagPhoto} alt="Tag" fill className="object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Tag</span>
                    </div>
                    <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-warm bg-[#FAF7F2]">
                      <Image src={item.media.flawOrProofPhoto} alt="Proof" fill className="object-cover" />
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center">Flaw/Proof</span>
                    </div>
                  </div>

                  {/* Video Inspection */}
                  {item.media.naturalLightVideo ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-warm">
                      <video src={item.media.naturalLightVideo} controls playsInline className="w-full h-full object-cover" />
                      <div className="absolute top-1.5 left-1.5 bg-black/60 text-white text-[10px] px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Video className="w-3 h-3 text-terracotta" />
                        <span>Natural Daylight Clip</span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 bg-rose-50 text-rose-800 text-xs rounded-lg border border-rose-200">
                      ⚠ Mandatory natural light video is missing!
                    </div>
                  )}
                </div>

                {/* Details & Actions (7 cols) */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-2 text-xs">
                    <h3 className="font-serif-brand text-lg font-bold text-charcoal">{item.title}</h3>
                    <p className="text-charcoal-muted leading-relaxed whitespace-pre-line bg-[#FAF7F2] p-3 rounded-xl border border-warm">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[11px]">
                      <div><strong>Category:</strong> {item.category} ({item.subcategory})</div>
                      <div><strong>Size / Fit:</strong> {item.size} ({item.genderFit})</div>
                      <div><strong>Condition:</strong> {item.condition}</div>
                      <div><strong>Age:</strong> {item.ageOfItem}</div>
                      <div><strong>Material:</strong> {item.material}</div>
                      <div><strong>Colour:</strong> {item.colour}</div>
                    </div>

                    <div className="pt-2 text-sm">
                      <span className="text-charcoal-muted">Listed Price: </span>
                      <strong className="text-forest text-base">₹{item.price}</strong>
                    </div>
                  </div>

                  {/* Admin Action Buttons */}
                  <div className="pt-3 border-t border-warm flex flex-wrap items-center gap-2">
                    {item.status === 'pending' && (
                      <>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleApprove(item.id)}
                          className="bg-emerald-700 hover:bg-emerald-800 text-xs"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                          <span>Approve & Make Live</span>
                        </Button>

                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => setRejectModalListingId(item.id)}
                          className="text-xs"
                        >
                          <XCircle className="w-3.5 h-3.5 mr-1" />
                          <span>Reject with Reason</span>
                        </Button>
                      </>
                    )}

                    {item.status === 'live' && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleRemove24h(item.id, item.sellerId)}
                        className="text-xs bg-rose-700 hover:bg-rose-800"
                      >
                        <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                        <span>Remove within 24 Hours & Issue Warning</span>
                      </Button>
                    )}

                    <Link
                      href={`/product/${item.id}`}
                      className="text-xs bg-[#FAF7F2] border border-warm px-3 py-1.5 rounded-full text-charcoal hover:border-forest"
                    >
                      View Live Page
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Reject Modal */}
      {rejectModalListingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-warm shadow-xl space-y-4">
            <h3 className="font-bold text-base text-charcoal">Reject Listing</h3>
            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">
                Rejection Reason (Sent to seller):
              </label>
              <textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-xs text-charcoal"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-charcoal cursor-pointer">
              <input
                type="checkbox"
                checked={sendWarningWithReject}
                onChange={(e) => setSendWarningWithReject(e.target.checked)}
                className="accent-terracotta"
              />
              <span>Issue a formal policy warning to seller (+1 warning)</span>
            </label>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setRejectModalListingId(null)}>
                Cancel
              </Button>
              <Button variant="danger" size="sm" onClick={confirmReject}>
                Confirm Rejection
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
