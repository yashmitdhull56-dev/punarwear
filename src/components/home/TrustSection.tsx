import React from 'react';
import { ShieldCheck, Video, Lock, RotateCcw } from 'lucide-react';

export const TrustSection: React.FC = () => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Complete Anonymity',
      desc: 'Seller names, phone numbers, and addresses are strictly concealed. No uncomfortable negotiations.',
    },
    {
      icon: Video,
      title: 'Raw Daylight Footage',
      desc: 'No catalog stock images. 4 specific daylight angles and 1 video verify weave, flaws, and care tag.',
    },
    {
      icon: RotateCcw,
      title: '5-Day Return Guarantee',
      desc: 'Full refund if the received garment fails to match the seller’s raw photos, verified via unboxing video.',
    },
    {
      icon: Lock,
      title: 'Platform Escrow Holding',
      desc: 'Buyer funds are held safely by Punarwear until the 5-day inspection period has peacefully elapsed.',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#E6E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8553D]">
            Trust & Security Architecture
          </span>
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#222222]">
            Why Resale Works on Punarwear
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            Engineered from visual psychology to remove uncertainty from every single pre-owned purchase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 sm:p-7 bg-white border border-[#E0DCD3] flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-sm bg-[#FAF7F2] border border-[#E6E1D8] text-[#1F4D3A] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-sm text-[#222222]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed">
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
