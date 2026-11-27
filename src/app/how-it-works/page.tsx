import React from 'react';
import Link from 'next/link';
import { Camera, Truck, RotateCcw, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'How Punarwear Works | Transparent Marketplace Steps',
  description: 'Learn how buying and selling pre-owned clothes works on Punarwear.',
};

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-forest bg-forest-light px-3.5 py-1.5 rounded-full">
          Step-by-Step
        </span>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-bold text-charcoal">
          How Punarwear Works
        </h1>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          From wardrobe listing to insured courier delivery and escrow payout, here is our full lifecycle.
        </p>
      </div>

      <div className="space-y-8">
        {/* Step 1 */}
        <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 rounded-2xl bg-forest text-white font-serif-brand font-bold text-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
            01
          </div>
          <div className="space-y-3 flex-1">
            <h2 className="font-serif-brand text-2xl font-bold text-charcoal">
              Seller Lists with Raw Daylight Media
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Every seller submits minimum 4 photos (front, back, brand/size tag, and flaw or no-flaw close-up) plus exactly one 10-30s natural daylight video. We check that no filters or stock images are used. Every listing is reviewed by admin before going live.
            </p>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-warm text-xs text-charcoal font-medium">
              ★ Commission structure: Under ₹100 = ₹5 | ₹100 to ₹500 = ₹20 | Above ₹500 = ₹50. Zero listing fees.
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 rounded-2xl bg-terracotta text-white font-serif-brand font-bold text-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
            02
          </div>
          <div className="space-y-3 flex-1">
            <h2 className="font-serif-brand text-2xl font-bold text-charcoal">
              Buyer Pays & Money is Held in Escrow
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Buyer purchases securely via Razorpay. The money is held safely by Punarwear. Seller identity is never revealed. Punarwear automatically schedules doorstep courier pickup from the seller and delivery to the buyer.
            </p>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-warm text-xs text-charcoal font-medium">
              ★ Shipping choice: If seller chose &ldquo;Buyer pays&rdquo;, ₹70 is added at checkout. If seller chose &ldquo;I pay&rdquo;, delivery is free for the buyer and deducted from seller payout.
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white rounded-3xl border border-warm p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-14 h-14 rounded-2xl bg-emerald-800 text-white font-serif-brand font-bold text-2xl flex items-center justify-center flex-shrink-0 shadow-sm">
            03
          </div>
          <div className="space-y-3 flex-1">
            <h2 className="font-serif-brand text-2xl font-bold text-charcoal">
              5-Day Inspection & Automatic Payout
            </h2>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              Once delivered, the buyer has a full 5-day inspection window. If the garment matches the raw photos and description, the order automatically transitions to payout-eligible, and funds are disbursed to the seller&apos;s UPI ID or bank account.
            </p>
            <div className="bg-[#FAF7F2] p-3 rounded-xl border border-warm text-xs text-charcoal font-medium">
              ★ Return rule: Returns require proof photos and an unboxing video. Allowed strictly if the item was misrepresented.
            </div>
          </div>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          href="/seller/listings/new"
          className="inline-flex items-center gap-2 bg-forest hover:bg-forest-hover text-white text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-sm"
        >
          <span>Start Selling Today</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

