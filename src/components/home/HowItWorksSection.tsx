import React from 'react';

const steps = [
  {
    num: '01',
    title: 'Daylight Verification',
    desc: 'Sellers shoot 4 raw daylight photos and 1 natural drape video. Zero filters, zero editing. Reviewed before listing goes live.',
    tag: 'No Listing Fee',
    color: 'bg-[#1F4D3A]',
  },
  {
    num: '02',
    title: 'Escrow & Doorstep Courier',
    desc: 'Buyer pays into our secure escrow. We schedule pickup from the seller and deliver to the buyer. Zero contact between parties.',
    tag: '100% Anonymous',
    color: 'bg-[#C8553D]',
  },
  {
    num: '03',
    title: '5-Day Review & Payout',
    desc: "Buyer has 5 days to inspect and raise returns with an unboxing video. After the window, payout goes directly to seller's UPI or bank.",
    tag: 'Verified Transfer',
    color: 'bg-[#1F4D3A]',
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="bg-[#1A3328] py-16 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-14">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#C8553D]">The Protocol</span>
          <h2 className="font-serif-brand text-2xl sm:text-4xl text-white mt-2 tracking-tight">How Punarwear Works</h2>
          <p className="text-sm text-white/50 mt-3 leading-relaxed font-light">
            Structured escrow eliminates the friction, fraud, and awkward negotiations of traditional resale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((st) => (
            <div
              key={st.num}
              className="bg-white/5 border border-white/10 p-7 space-y-5 hover:bg-white/8 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-white/20">{st.num}</span>
                <span className="text-[9px] tracking-widest uppercase font-semibold text-white/50 border border-white/15 px-2.5 py-1 rounded-[2px]">
                  {st.tag}
                </span>
              </div>

              <div className={`w-6 h-0.5 ${st.color}`} />

              <div>
                <h3 className="font-serif-brand text-lg text-white font-bold">{st.title}</h3>
                <p className="text-xs text-white/50 mt-2 leading-relaxed font-light">{st.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
