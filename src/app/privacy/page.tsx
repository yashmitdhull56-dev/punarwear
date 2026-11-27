import React from 'react';
import { ShieldCheck, Lock, EyeOff } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy & Anonymity Pledge | Punarwear',
  description: 'How Punarwear protects buyer and seller data and maintains complete transaction anonymity.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-forest bg-forest-light px-3 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Privacy First Architecture</span>
        </div>
        <h1 className="font-serif-brand text-3xl sm:text-4xl font-bold text-charcoal">
          Privacy Policy & Anonymity Pledge
        </h1>
        <p className="text-xs text-charcoal-muted">Last updated: November 2026</p>
      </div>

      <div className="bg-white rounded-3xl border border-warm p-8 space-y-6 text-xs sm:text-sm text-charcoal leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest flex items-center gap-2">
            <EyeOff className="w-5 h-5 text-forest" />
            <span>1. Zero Seller Identity Exposure</span>
          </h2>
          <p>
            Unlike open classifieds boards, Punarwear never exposes your real name, phone number, city, or personal social profile to buyers. Listings and order receipts scrub all seller identifiers. Pickup addresses are transmitted solely to our contracted courier partner for label generation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest flex items-center gap-2">
            <Lock className="w-5 h-5 text-forest" />
            <span>2. Financial & Payout Security</span>
          </h2>
          <p>
            Payment transactions are processed through Razorpay with 256-bit SSL encryption. Seller bank account details and UPI IDs are stored securely with strict row-level segregation and accessed solely by automated transfer routines and authorized administrators.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-bold text-base text-forest">3. Data Retention & Compliance</h2>
          <p>
            We retain transaction records solely for tax compliance, anti-fraud enforcement, and dispute resolution in accordance with Indian IT laws. We never sell your personal contact information to third-party advertisers.
          </p>
        </section>
      </div>
    </div>
  );
}

