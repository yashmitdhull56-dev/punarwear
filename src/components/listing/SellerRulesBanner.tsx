import React from 'react';
import { Camera, Sun, Ban, Check } from 'lucide-react';

export const SellerRulesBanner: React.FC = () => {
  return (
    <div className="bg-white border border-[#E0DCD3] p-5 sm:p-6 mb-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E6E1D8]">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-[#1F4D3A]" />
          <h3 className="font-serif-brand font-bold text-base text-[#222222]">
            Daylight Verification Standards
          </h3>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#777777]">
          Quality Protocol
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs">
        <div className="space-y-2 border-l-2 border-[#1F4D3A] pl-3.5">
          <span className="font-bold text-[#1F4D3A] uppercase tracking-wider text-[11px] block">
            Approved Standards
          </span>
          <ul className="space-y-1.5 text-[#555555]">
            <li className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#1F4D3A] flex-shrink-0" />
              <span>Natural daylight (unfiltered authentic weave)</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#1F4D3A] flex-shrink-0" />
              <span>Clean plain background (laid flat or hanger)</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-[#1F4D3A] flex-shrink-0" />
              <span>Legible brand & size wash care tag</span>
            </li>
          </ul>
        </div>

        <div className="space-y-2 border-l-2 border-[#C8553D] pl-3.5">
          <span className="font-bold text-[#C8553D] uppercase tracking-wider text-[11px] block">
            Strictly Prohibited
          </span>
          <ul className="space-y-1.5 text-[#555555]">
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D] flex-shrink-0" />
              <span>No stock images or filtered beauty camera shots</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D] flex-shrink-0" />
              <span>No contact info (phone numbers, social handles, links)</span>
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D] flex-shrink-0" />
              <span>No low-light or flash glare photos</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
