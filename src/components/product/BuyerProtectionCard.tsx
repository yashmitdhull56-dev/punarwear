import React from 'react';
import { ShieldCheck, RotateCcw, Video, Lock } from 'lucide-react';

export const BuyerProtectionCard: React.FC = () => {
  return (
    <div className="bg-[#FAF7F2] border border-warm rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-forest font-semibold text-sm">
        <ShieldCheck className="w-5 h-5 text-forest" />
        <span>Punarwear Buyer Protection</span>
      </div>

      <div className="space-y-3 text-xs text-charcoal-muted">
        <div className="flex items-start gap-2.5">
          <RotateCcw className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal font-medium">5-Day Return Guarantee:</strong>
            <p className="mt-0.5">
              If this item does not match the listed images or described condition, request a return within 5 days of delivery with your unboxing video for a full refund.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal font-medium">Platform Escrow:</strong>
            <p className="mt-0.5">
              Your payment is held safely by Punarwear. Seller is only paid after the 5-day inspection window has elapsed.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Video className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-charcoal font-medium">Raw Media Authenticity:</strong>
            <p className="mt-0.5">
              Zero filter policy. Inspected under natural daylight before dispatch.
            </p>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-warm text-[11px] text-charcoal-light flex items-center justify-between">
        <span>No buyer-seller contact exchange</span>
        <span className="font-medium text-forest">Zero Fraud Guarantee</span>
      </div>
    </div>
  );
};

