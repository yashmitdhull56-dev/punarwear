'use client';

import React, { useState } from 'react';
import { ReturnReason } from '@/types';
import { Button } from '@/components/ui/Button';
import { AlertCircle, Video, Camera, Upload, X, ShieldAlert, Sparkles } from 'lucide-react';

interface ReturnRequestModalProps {
  orderId: string;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    orderId: string;
    reason: ReturnReason;
    notes: string;
    photos: string[];
    unboxingVideoUrl: string;
  }) => void;
}

export const ReturnRequestModal: React.FC<ReturnRequestModalProps> = ({
  orderId,
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [reason, setReason] = useState<ReturnReason>('not_as_described');
  const [notes, setNotes] = useState('');
  const [photo1, setPhoto1] = useState('');
  const [photo2, setPhoto2] = useState('');
  const [unboxingVideoUrl, setUnboxingVideoUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleQuickFill = () => {
    setNotes('Item received has an unlisted stain near the collar and fabric texture is significantly rougher than depicted in the listing photos.');
    setPhoto1('https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800');
    setPhoto2('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800');
    setUnboxingVideoUrl('https://assets.mixkit.co/videos/preview/mixkit-folds-of-a-cotton-shirt-under-daylight-41885-large.mp4');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notes.trim() || !unboxingVideoUrl.trim() || !photo1.trim()) {
      alert('Please provide notes, at least one photo, and the mandatory unboxing video URL.');
      return;
    }

    setIsSubmitting(true);
    onSubmit({
      orderId,
      reason,
      notes: notes.trim(),
      photos: [photo1, photo2].filter(Boolean),
      unboxingVideoUrl: unboxingVideoUrl.trim(),
    });
    setIsSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 border border-warm shadow-xl space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-warm">
          <div>
            <h3 className="font-serif-brand font-bold text-lg text-charcoal">Request Item Return</h3>
            <p className="text-xs text-charcoal-muted mt-0.5">Order ID: {orderId}</p>
          </div>
          <button onClick={onClose} className="p-1.5 text-charcoal-muted hover:text-charcoal rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Policy notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
          <ShieldAlert className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
          <p>
            Returns are strictly allowed <strong>within 5 days of delivery</strong> and <strong>ONLY if the item does not match the listed images or description</strong>. An unboxing video is required for admin verification.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
          {/* Reason selector */}
          <div>
            <label className="block font-medium text-charcoal mb-1">Return Reason</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value as ReturnReason)}
              className="w-full bg-white border border-warm rounded-lg p-2.5 text-charcoal text-xs sm:text-sm focus:outline-none focus:border-forest"
            >
              <option value="not_as_described">Item does not match listed description or photos</option>
              <option value="undisclosed_damage">Undisclosed damage / flaws / stains not shown in listing</option>
              <option value="wrong_item">Completely different item or size received</option>
              <option value="counterfeit_or_flawed">Counterfeit or fabric material mismatch</option>
            </select>
          </div>

          {/* Description of mismatch */}
          <div>
            <label className="block font-medium text-charcoal mb-1">Details & Discrepancies</label>
            <textarea
              rows={3}
              placeholder="Explain how the item differs from the listed photos and description..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-white border border-warm rounded-lg p-2.5 text-charcoal text-xs sm:text-sm focus:outline-none focus:border-forest"
              required
            />
          </div>

          {/* Proof Photos */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-medium text-charcoal flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-forest" />
                <span>Evidence Photos (Discrepancy Close-ups)</span>
              </label>
              <button
                type="button"
                onClick={handleQuickFill}
                className="text-[11px] text-forest hover:underline flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-terracotta" />
                <span>Auto-fill Proof</span>
              </button>
            </div>
            <input
              type="text"
              placeholder="Photo 1 URL (flaw or tag mismatch)..."
              value={photo1}
              onChange={(e) => setPhoto1(e.target.value)}
              className="w-full bg-white border border-warm rounded-lg p-2 text-xs text-charcoal focus:outline-none focus:border-forest"
              required
            />
            <input
              type="text"
              placeholder="Photo 2 URL (optional comparison)..."
              value={photo2}
              onChange={(e) => setPhoto2(e.target.value)}
              className="w-full bg-white border border-warm rounded-lg p-2 text-xs text-charcoal focus:outline-none focus:border-forest"
            />
          </div>

          {/* Mandatory Unboxing Video */}
          <div>
            <label className="block font-medium text-charcoal mb-1 flex items-center gap-1.5">
              <Video className="w-4 h-4 text-terracotta" />
              <span>Mandatory Unboxing Video URL</span>
            </label>
            <input
              type="text"
              placeholder="Video URL or uploaded link showing parcel opening..."
              value={unboxingVideoUrl}
              onChange={(e) => setUnboxingVideoUrl(e.target.value)}
              className="w-full bg-white border border-warm rounded-lg p-2.5 text-xs text-charcoal focus:outline-none focus:border-forest"
              required
            />
            <p className="text-[11px] text-charcoal-muted mt-1">
              Required by policy to verify seal integrity and prevent fraudulent return claims.
            </p>
          </div>

          <div className="pt-3 border-t border-warm flex items-center justify-end gap-3">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="accent" size="sm" isLoading={isSubmitting}>
              Submit Return Claim
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

