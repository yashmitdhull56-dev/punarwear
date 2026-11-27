import React from 'react';
import Link from 'next/link';
import { RotateCcw, Video, ShieldCheck, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export const metadata = {
  title: '5-Day Return Guarantee & Escrow Policy | Punarwear',
  description: 'Punarwear 5-day return policy for pre-owned garments. Unboxing video and evidence guidelines.',
};

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-terracotta bg-terracotta-light px-3.5 py-1.5 rounded-full">
          Buyer Protection
        </span>
        <h1 className="font-serif-brand text-4xl font-bold text-charcoal">
          5-Day Return Policy
        </h1>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          Punarwear protects every buyer with a strict 5-day escrow window from the exact delivery timestamp.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 space-y-6 shadow-xs text-sm text-charcoal leading-relaxed">
        <h2 className="font-serif-brand text-2xl font-bold text-forest">
          When Are Returns Permitted?
        </h2>
        <p>
          Because Punarwear is a peer-to-peer resale marketplace for individual garments, returns are <strong>allowed exclusively within 5 days of delivery</strong> and <strong>ONLY if the received item does not match the listed raw images or description</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2">
            <span className="font-bold text-emerald-900 block text-sm">Valid Return Grounds:</span>
            <ul className="space-y-1 list-disc list-inside text-emerald-800">
              <li>Item has unlisted stains, tears, or significant holes</li>
              <li>Incorrect size delivered compared to listing tag</li>
              <li>Fabric material or brand is counterfeit/misrepresented</li>
              <li>Garment is a different color or style entirely</li>
            </ul>
          </div>

          <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 space-y-2">
            <span className="font-bold text-rose-900 block text-sm">Non-Returnable Grounds:</span>
            <ul className="space-y-1 list-disc list-inside text-rose-800">
              <li>Minor sizing fit preference where listing measurements matched</li>
              <li>Buyer change of mind after delivery</li>
              <li>Claims filed after the 5-day window has expired</li>
              <li>Claims submitted without a parcel unboxing video</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-[#FAF7F2] border-2 border-warm rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-forest font-serif-brand font-bold text-xl">
          <Video className="w-6 h-6 text-terracotta" />
          <span>Mandatory Unboxing Video Requirement</span>
        </div>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          To ensure total fairness between buyers and sellers and eliminate parcel tampering, all return claims must include an unedited parcel unboxing video showing:
        </p>
        <ul className="text-xs text-charcoal-muted space-y-1.5 list-disc list-inside pl-2">
          <li>The sealed parcel flyer with readable tracking barcode</li>
          <li>Opening of the package seal on camera</li>
          <li>Immediate inspection of the garment showing the disputed flaw</li>
        </ul>
      </div>

      <div className="bg-white rounded-2xl border border-warm p-6 space-y-3">
        <h3 className="font-bold text-base text-charcoal">Automatic Seller Payout Release</h3>
        <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
          If no return request is filed by the buyer within 5 calendar days of courier delivery, the order automatically becomes <strong className="text-forest">payout eligible</strong> via our scheduled platform job. The seller payout is then released to their registered UPI or bank account.
        </p>
      </div>
    </div>
  );
}

