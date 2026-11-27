import React from 'react';
import { ShieldCheck, Video, Lock, RotateCcw, Ban, Sparkles } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Complete Buyer & Seller Anonymity',
      desc: 'Seller names, phone numbers, addresses, and social handles are never shown to buyers or exposed in APIs. Zero awkward chats or low-ball harassment.',
    },
    {
      icon: Video,
      title: 'Mandatory Daylight Video & Raw Photos',
      desc: 'No stock photos and no filters. Every item must have minimum 4 specific photos and a 10-30s natural daylight video before admin approval.',
    },
    {
      icon: RotateCcw,
      title: '5-Day Return Guarantee',
      desc: 'If an item arrives with undisclosed flaws or does not match the raw photos, initiate a return within 5 days with your unboxing video for a full refund.',
    },
    {
      icon: Lock,
      title: 'Platform Escrow Protection',
      desc: 'Payment is securely held by Punarwear. Payout to seller occurs only after the 5-day inspection window has peacefully elapsed.',
    },
  ];

  return (
    <section className="py-16 bg-[#FDFBF7] border-t border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-forest font-semibold bg-forest-light px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-terracotta" />
            <span>Built on Trust & Integrity</span>
          </div>
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-charcoal">
            Why India Trusts Punarwear
          </h2>
          <p className="text-sm text-charcoal-muted leading-relaxed">
            Resale shouldn&apos;t feel like a risky classifieds transaction. We built the guarantees that were missing from Indian pre-owned fashion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-white rounded-2xl border border-warm shadow-xs flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-light text-forest flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-forest" />
                </div>
                <div>
                  <h3 className="font-semibold text-base text-charcoal mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

