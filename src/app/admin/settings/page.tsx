'use client';

import React, { useState } from 'react';
import { useStore } from '@/lib/store';
import { AdminNav } from '@/components/admin/AdminNav';
import { Button } from '@/components/ui/Button';
import { Sliders, Save, ShieldCheck, DollarSign, Clock, Truck } from 'lucide-react';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useStore();

  const [minPrice, setMinPrice] = useState(settings.minListingPrice);
  const [flatShipping, setFlatShipping] = useState(settings.flatShippingFee);
  const [returnDays, setReturnDays] = useState(settings.returnWindowDays);
  const [tier1Max, setTier1Max] = useState(settings.tier1Max);
  const [tier1Fee, setTier1Fee] = useState(settings.tier1Fee);
  const [tier2Max, setTier2Max] = useState(settings.tier2Max);
  const [tier2Fee, setTier2Fee] = useState(settings.tier2Fee);
  const [tier3Fee, setTier3Fee] = useState(settings.tier3Fee);

  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      minListingPrice: Number(minPrice),
      flatShippingFee: Number(flatShipping),
      returnWindowDays: Number(returnDays),
      tier1Max: Number(tier1Max),
      tier1Fee: Number(tier1Fee),
      tier2Max: Number(tier2Max),
      tier2Fee: Number(tier2Fee),
      tier3Fee: Number(tier3Fee),
    });

    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta">
            Platform Configuration
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            Fee Settings & Tiers
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Admin-editable commission tiers, minimum listing price, return window, and logistics fee.
          </p>
        </div>
      </div>

      <AdminNav />

      {savedMessage && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-xl text-xs font-semibold animate-fade-in">
          ✓ Platform settings successfully updated and applied across all live calculations!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Commission Tiers */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm">
            <DollarSign className="w-5 h-5 text-forest" />
            <h2 className="font-semibold text-base text-charcoal">
              Commission Per Sale Tiers (Rule 1)
            </h2>
          </div>

          <p className="text-xs text-charcoal-muted">
            Punarwear charges zero listing or subscription fees. We collect commission strictly per successful sale:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            {/* Tier 1 */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-warm space-y-2">
              <span className="font-bold text-charcoal block">Tier 1 (&lt; ₹{tier1Max})</span>
              <p className="text-charcoal-muted text-[11px]">Budget items under ₹{tier1Max}</p>
              <div>
                <label className="text-[11px] font-medium text-charcoal-muted block">Fee (₹)</label>
                <input
                  type="number"
                  value={tier1Fee}
                  onChange={(e) => setTier1Fee(Number(e.target.value))}
                  className="w-full bg-white border border-warm rounded-lg p-2 font-bold text-forest text-sm"
                  required
                />
              </div>
            </div>

            {/* Tier 2 */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-warm space-y-2">
              <span className="font-bold text-charcoal block">Tier 2 (₹{tier1Max} - ₹{tier2Max})</span>
              <p className="text-charcoal-muted text-[11px]">Mid-range finds (Default ₹20)</p>
              <div>
                <label className="text-[11px] font-medium text-charcoal-muted block">Fee (₹)</label>
                <input
                  type="number"
                  value={tier2Fee}
                  onChange={(e) => setTier2Fee(Number(e.target.value))}
                  className="w-full bg-white border border-warm rounded-lg p-2 font-bold text-forest text-sm"
                  required
                />
              </div>
            </div>

            {/* Tier 3 */}
            <div className="p-4 rounded-xl bg-[#FAF7F2] border border-warm space-y-2">
              <span className="font-bold text-charcoal block">Tier 3 (&gt; ₹{tier2Max})</span>
              <p className="text-charcoal-muted text-[11px]">Premium apparel & sarees</p>
              <div>
                <label className="text-[11px] font-medium text-charcoal-muted block">Fee (₹)</label>
                <input
                  type="number"
                  value={tier3Fee}
                  onChange={(e) => setTier3Fee(Number(e.target.value))}
                  className="w-full bg-white border border-warm rounded-lg p-2 font-bold text-forest text-sm"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* Other Platform Thresholds */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm">
            <Sliders className="w-5 h-5 text-forest" />
            <h2 className="font-semibold text-base text-charcoal">
              Platform Thresholds & Inspection Window
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block text-charcoal font-medium mb-1">
                Minimum Listing Price (₹)
              </label>
              <input
                type="number"
                min={50}
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 font-bold text-charcoal text-sm"
                required
              />
              <span className="text-[10px] text-charcoal-muted mt-1 block">
                Default: ₹100 minimum to ensure quality
              </span>
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-1">
                Flat Shipping Fee (₹)
              </label>
              <input
                type="number"
                min={0}
                value={flatShipping}
                onChange={(e) => setFlatShipping(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 font-bold text-charcoal text-sm"
                required
              />
              <span className="text-[10px] text-charcoal-muted mt-1 block">
                All-India courier flat rate (Default: ₹70)
              </span>
            </div>

            <div>
              <label className="block text-charcoal font-medium mb-1">
                Return Window (Days)
              </label>
              <input
                type="number"
                min={1}
                max={14}
                value={returnDays}
                onChange={(e) => setReturnDays(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 font-bold text-charcoal text-sm"
                required
              />
              <span className="text-[10px] text-charcoal-muted mt-1 block">
                Inspection duration (Default: 5 days)
              </span>
            </div>
          </div>
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full text-base font-semibold">
          <Save className="w-4 h-4 mr-2" />
          <span>Save Changes to Settings Table</span>
        </Button>
      </form>
    </div>
  );
}

