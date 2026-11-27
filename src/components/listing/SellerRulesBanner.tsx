import React from 'react';
import { Camera, AlertCircle, Sun, Ban, CheckCircle } from 'lucide-react';

export const SellerRulesBanner: React.FC = () => {
  return (
    <div className="bg-[#FDFBF7] border-2 border-forest/30 rounded-2xl p-5 mb-6 shadow-sm">
      <div className="flex items-center gap-2 text-forest font-serif-brand font-bold text-base sm:text-lg mb-2">
        <Camera className="w-5 h-5 text-terracotta" />
        <span>Mandatory Raw Media Rules (Strictly Enforced)</span>
      </div>

      <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-4">
        To uphold Punarwear&apos;s 100% trust standard and prevent returns, all listings require unedited raw photos and a natural daylight video. Listings failing these rules will be rejected by our review team.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-2 bg-white p-3 rounded-xl border border-warm">
          <span className="font-semibold text-emerald-800 flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            DO THIS:
          </span>
          <ul className="space-y-1 text-charcoal-muted list-disc list-inside">
            <li>Shoot under indirect <strong>natural daylight</strong></li>
            <li>Use a plain, clean background (wall, floor, or door)</li>
            <li>Lay item completely flat or hang on a neat hanger</li>
            <li>Include close-up of tag showing brand & size</li>
            <li>Take close-up of flaws (or proof of zero flaws)</li>
          </ul>
        </div>

        <div className="space-y-2 bg-white p-3 rounded-xl border border-warm">
          <span className="font-semibold text-rose-800 flex items-center gap-1.5">
            <Ban className="w-4 h-4 text-rose-600" />
            NEVER DO THIS:
          </span>
          <ul className="space-y-1 text-charcoal-muted list-disc list-inside">
            <li><strong>NO filters</strong> or beauty camera effects</li>
            <li><strong>NO stock images</strong> from brand websites</li>
            <li><strong>NO heavy post-processing</strong> or color shifts</li>
            <li><strong>NO contact info</strong> (phone, email, Instagram)</li>
            <li><strong>NO dark, blurry, or low-light shots</strong></li>
          </ul>
        </div>
      </div>
    </div>
  );
};

