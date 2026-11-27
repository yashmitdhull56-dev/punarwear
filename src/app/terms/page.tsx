import React from 'react';

export const metadata = {
  title: 'Terms of Service | Punarwear',
  description: 'Terms and conditions governing the use of Punarwear resale marketplace.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-forest">Legal</span>
        <h1 className="font-serif-brand text-3xl sm:text-4xl font-bold text-charcoal">
          Terms of Service
        </h1>
        <p className="text-xs text-charcoal-muted">Last updated: November 2026</p>
      </div>

      <div className="bg-white rounded-3xl border border-warm p-8 space-y-6 text-xs sm:text-sm text-charcoal leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest">1. Platform Nature</h2>
          <p>
            Punarwear (&ldquo;we&rdquo;, &ldquo;platform&rdquo;) operates an Indian online peer-to-peer marketplace facilitating the purchase and sale of authentic pre-owned and vintage clothing. Punarwear acts as an escrow intermediary and logistics coordinator.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest">2. Seller Obligations & Commission</h2>
          <p>
            Sellers agree to accurately represent garments using unaltered natural daylight photos and video. Punarwear charges commission only upon a successful completed transaction based on administrative tiers (below ₹100: ₹5, ₹100-₹500: ₹20, above ₹500: ₹50). There are zero listing or subscription fees.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest">3. Strict Anonymity & Anti-Circumvention</h2>
          <p>
            Users are strictly prohibited from sharing phone numbers, emails, addresses, social handles, or attempting off-platform transactions. Any listing attempting contact exchange will be immediately rejected or removed. Three policy warnings result in permanent suspension.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest">4. Escrow & Returns</h2>
          <p>
            Buyer funds are held in platform escrow until 5 days after verified delivery. Return claims require an unboxing video and evidence photos. If approved for seller fault, return shipping fees are deducted from seller accounts.
          </p>
        </section>
      </div>
    </div>
  );
}

