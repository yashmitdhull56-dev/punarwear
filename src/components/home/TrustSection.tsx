import React from 'react';
import { Video, Shield, Truck, RotateCcw } from 'lucide-react';

const pillars = [
  {
    icon: Video,
    title: 'Daylight Video Standard',
    desc: 'Every listing requires a mandatory natural-light video and 4+ unfiltered photos before approval.',
    accent: '#1F4D3A',
  },
  {
    icon: Shield,
    title: '5-Day Buyer Escrow',
    desc: 'Your payment is held in platform escrow and only released to the seller after your inspection window.',
    accent: '#1F4D3A',
  },
  {
    icon: Truck,
    title: 'Doorstep Logistics',
    desc: "We arrange prepaid pickup from the seller's home and deliver to your door. No coordination required.",
    accent: '#1F4D3A',
  },
  {
    icon: RotateCcw,
    title: '5-Day Return Window',
    desc: 'Not as described? File a return with an unboxing video within 5 days for a full refund.',
    accent: '#C8553D',
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section className="bg-[#FAF7F2] border-t border-[#E6E1D8] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 space-y-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8553D]">Buyer & Seller Protection</span>
          <h2 className="font-serif-brand text-2xl sm:text-4xl text-[#222222] tracking-tight">Built on Trust</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="bg-white border border-[#E6E1D8] p-6 space-y-4 card-lift"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-sm"
                  style={{ background: p.accent + '12' }}
                >
                  <Icon className="w-5 h-5" style={{ color: p.accent }} />
                </div>
                <div>
                  <h3 className="font-serif-brand text-base text-[#222222] font-bold">{p.title}</h3>
                  <p className="text-xs text-[#888888] mt-1.5 leading-relaxed font-light">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
