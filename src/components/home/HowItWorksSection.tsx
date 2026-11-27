import React from 'react';
import { Camera, Truck, RotateCcw, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'List With Raw Daylight Media',
      desc: 'Sellers upload minimum 4 photos and 1 daylight video showing authentic drape, tags, and condition. No filters or stock photos allowed.',
      icon: Camera,
      pill: 'Zero Listing Fee',
    },
    {
      step: '02',
      title: 'Doorstep Courier & Escrow Holding',
      desc: 'Buyer pays safely through Razorpay. Punarwear arranges doorstep pickup from seller and insured delivery. Money is held securely in platform escrow.',
      icon: Truck,
      pill: 'Zero Identity Exchange',
    },
    {
      step: '03',
      title: '5-Day Inspection & Instant Payout',
      desc: 'Buyer has 5 full days to inspect with unboxing video. If everything matches, payout is automatically released to seller’s UPI or bank account.',
      icon: RotateCcw,
      pill: '100% Guaranteed',
    },
  ];

  return (
    <section className="py-16 bg-white border-t border-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-wider text-forest font-semibold">
            Simple & Transparent
          </span>
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-charcoal mt-1">
            How Punarwear Works
          </h2>
          <p className="text-sm text-charcoal-muted mt-2">
            A dignified, privacy-first resale marketplace designed to make pre-loved clothing as reliable as buying new.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((st, i) => {
            const Icon = st.icon;
            return (
              <div
                key={st.step}
                className="relative bg-[#FAF7F2] p-6 rounded-2xl border border-warm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif-brand text-3xl font-bold text-forest/40">
                      {st.step}
                    </span>
                    <span className="text-[11px] font-medium bg-white text-forest border border-warm px-2.5 py-1 rounded-full">
                      {st.pill}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-forest-light text-forest flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-forest" />
                  </div>

                  <h3 className="font-serif-brand text-lg font-bold text-charcoal mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-hover"
          >
            <span>Read Complete Workflow & Commission Structure</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

