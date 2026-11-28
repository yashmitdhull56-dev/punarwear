import React from 'react';
import { Camera, Truck, RotateCcw } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Daylight Verification',
      desc: 'Sellers upload 4 raw daylight photos and 1 authentic drape video. Unfiltered and unedited.',
      tag: 'Zero Listing Fee',
    },
    {
      num: '02',
      title: 'Doorstep Courier & Escrow',
      desc: 'Buyer prepays into platform escrow. We dispatch door-to-door courier. Zero contact exchange.',
      tag: '100% Anonymous',
    },
    {
      num: '03',
      title: '5-Day Review & Payout',
      desc: 'Buyer inspects with an unboxing video. Payout transfers automatically to the seller’s UPI/bank.',
      tag: 'Verified Transfer',
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-[#E6E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14 space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#1F4D3A]">
            The Protocol
          </span>
          <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#222222]">
            How Punarwear Works
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
            Eliminating the friction, fraud, and awkward chats of traditional resale through structured escrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((st) => (
            <div
              key={st.num}
              className="bg-[#FAF7F2] p-7 border border-[#E0DCD3] flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-2xl font-bold text-[#1F4D3A]">
                    {st.num}
                  </span>
                  <span className="text-[10px] tracking-widest uppercase font-semibold text-[#555555] border border-[#D9D4CB] bg-white px-2 py-0.5 rounded-[2px]">
                    {st.tag}
                  </span>
                </div>

                <h3 className="font-serif-brand text-lg font-bold text-[#222222]">
                  {st.title}
                </h3>

                <p className="text-xs text-[#666666] leading-relaxed">
                  {st.desc}
                </p>
              </div>

              <div className="h-0.5 w-8 bg-[#1F4D3A]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
