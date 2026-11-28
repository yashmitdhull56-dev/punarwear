import React from 'react';
import { ShieldCheck, RotateCcw, Video, Lock } from 'lucide-react';

export const BuyerProtectionCard: React.FC = () => {
  return (
    <div className="bg-[#FAF7F2] border border-[#E0DCD3] p-5 space-y-4 rounded-sm">
      <div className="flex items-center justify-between pb-3 border-b border-[#E6E1D8]">
        <div className="flex items-center gap-2 text-[#1F4D3A] font-bold text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-[#1F4D3A]" />
          <span>5-Day Buyer Protection Escrow</span>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-[#777777] font-semibold">
          Guaranteed
        </span>
      </div>

      <div className="space-y-3 text-xs text-[#555555]">
        <div className="flex items-start gap-2.5">
          <RotateCcw className="w-4 h-4 text-[#C8553D] flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-semibold text-[#222222]">5-Day Return Window</span>
            <p className="leading-relaxed">
              If the piece arrives with unlisted flaws or fabric discrepancy, request a return within 5 days with an unboxing video for a complete refund.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-[#1F4D3A] flex-shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <span className="font-semibold text-[#222222]">Escrow Holding</span>
            <p className="leading-relaxed">
              Your money is held by Punarwear until you receive and verify the piece. The seller is only settled once the return window closes.
            </p>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-[#E6E1D8] text-[10px] uppercase tracking-wider text-[#888888] flex items-center justify-between">
        <span>Zero Contact Leak</span>
        <span className="font-bold text-[#1F4D3A]">Doorstep Delivery</span>
      </div>
    </div>
  );
};
