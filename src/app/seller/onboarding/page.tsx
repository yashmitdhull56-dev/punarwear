'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Address } from '@/types';
import { Button } from '@/components/ui/Button';
import { Store, Truck, CreditCard, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';

export default function SellerOnboardingPage() {
  const router = useRouter();
  const { sellers, updateSellerProfile, setRole } = useStore();
  const currentSeller = sellers[0];

  const [businessName, setBusinessName] = useState(currentSeller?.businessOrDisplayName || 'Priya Verma');
  const [phone, setPhone] = useState(currentSeller?.phone || '9876543210');
  const [shippingPref, setShippingPref] = useState<'seller' | 'buyer'>(currentSeller?.shippingPreference || 'buyer');
  const [payoutType, setPayoutType] = useState<'upi' | 'bank_account'>(currentSeller?.payoutType || 'upi');
  const [upiId, setUpiId] = useState(currentSeller?.payoutUpiId || 'priyaverma@okhdfcbank');

  const [bankDetails, setBankDetails] = useState({
    accountHolderName: currentSeller?.payoutBankDetails?.accountHolderName || 'Priya Verma',
    accountNumber: currentSeller?.payoutBankDetails?.accountNumber || '50100234981245',
    ifscCode: currentSeller?.payoutBankDetails?.ifscCode || 'HDFC0000240',
    bankName: currentSeller?.payoutBankDetails?.bankName || 'HDFC Bank',
  });

  const [pickupAddress, setPickupAddress] = useState<Address>(
    currentSeller?.pickupAddress || {
      fullName: 'Priya Verma',
      phone: '9876543210',
      addressLine1: 'Flat 402, Green Acres Residency',
      addressLine2: 'Indiranagar 100ft Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
      landmark: 'Near Toit Pub',
    }
  );

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    updateSellerProfile(currentSeller.id, {
      businessOrDisplayName: businessName,
      phone,
      shippingPreference: shippingPref,
      payoutType,
      payoutUpiId: upiId,
      payoutBankDetails: bankDetails,
      pickupAddress,
    });

    setRole('seller');
    setTimeout(() => {
      setIsSaving(false);
      router.push('/seller/dashboard');
    }, 600);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest bg-forest-light px-3 py-1 rounded-full mb-2">
          <Store className="w-3.5 h-3.5 text-terracotta" />
          <span>Seller Onboarding & Preferences</span>
        </div>
        <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
          Configure Your Resale Profile
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1 leading-relaxed">
          Set up your verified doorstep pickup address, confidential payout channel, and shipping fee preference. 
          <strong className="text-forest font-semibold"> Your identity is never displayed to buyers.</strong>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* 1. Doorstep Pickup Address */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm">
            <MapPin className="w-5 h-5 text-forest" />
            <h2 className="font-semibold text-base text-charcoal">Doorstep Courier Pickup Location</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">Contact Person Name</label>
              <input
                type="text"
                required
                value={pickupAddress.fullName}
                onChange={(e) => setPickupAddress({ ...pickupAddress, fullName: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">Pickup Phone (For Courier Driver Call)</label>
              <input
                type="tel"
                required
                value={pickupAddress.phone}
                onChange={(e) => setPickupAddress({ ...pickupAddress, phone: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">Address Line 1 (Flat, House, Building)</label>
              <input
                type="text"
                required
                value={pickupAddress.addressLine1}
                onChange={(e) => setPickupAddress({ ...pickupAddress, addressLine1: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">City</label>
              <input
                type="text"
                required
                value={pickupAddress.city}
                onChange={(e) => setPickupAddress({ ...pickupAddress, city: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">State</label>
              <input
                type="text"
                required
                value={pickupAddress.state}
                onChange={(e) => setPickupAddress({ ...pickupAddress, state: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">Pincode (India)</label>
              <input
                type="text"
                required
                value={pickupAddress.pincode}
                onChange={(e) => setPickupAddress({ ...pickupAddress, pincode: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest font-mono"
              />
            </div>

            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">Landmark (Optional)</label>
              <input
                type="text"
                value={pickupAddress.landmark || ''}
                onChange={(e) => setPickupAddress({ ...pickupAddress, landmark: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>
          </div>
        </div>

        {/* 2. Core Rule 5: Shipping Fee Choice */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-warm">
            <Truck className="w-5 h-5 text-forest" />
            <h2 className="font-semibold text-base text-charcoal">Shipping Fee Preference</h2>
          </div>

          <p className="text-xs text-charcoal-muted leading-relaxed">
            Choose who covers the flat courier shipping fee (₹70). Punarwear manages all doorstep pickups and returns.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                shippingPref === 'buyer'
                  ? 'border-forest bg-forest-light/40 ring-1 ring-forest'
                  : 'border-warm bg-[#FAF7F2] hover:border-charcoal'
              }`}
            >
              <div>
                <input
                  type="radio"
                  name="shippingPref"
                  checked={shippingPref === 'buyer'}
                  onChange={() => setShippingPref('buyer')}
                  className="sr-only"
                />
                <span className="font-bold text-sm text-charcoal block mb-1">Buyer pays shipping</span>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  ₹70 shipping fee is added to the buyer&apos;s checkout total. No deduction from your earnings.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-forest mt-3 inline-block">
                ★ Most Popular for Sellers
              </span>
            </label>

            <label
              className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                shippingPref === 'seller'
                  ? 'border-forest bg-forest-light/40 ring-1 ring-forest'
                  : 'border-warm bg-[#FAF7F2] hover:border-charcoal'
              }`}
            >
              <div>
                <input
                  type="radio"
                  name="shippingPref"
                  checked={shippingPref === 'seller'}
                  onChange={() => setShippingPref('seller')}
                  className="sr-only"
                />
                <span className="font-bold text-sm text-charcoal block mb-1">I pay shipping (&ldquo;Free Delivery&rdquo;)</span>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  Attracts more buyers with a &ldquo;Free Delivery&rdquo; badge. The ₹70 courier fee is deducted from your net payout.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-terracotta mt-3 inline-block">
                Boosts Conversion by 35%
              </span>
            </label>
          </div>
        </div>

        {/* 3. Confidential Payout Details */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-warm">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-forest" />
              <h2 className="font-semibold text-base text-charcoal">Earnings Payout Channel</h2>
            </div>
            <span className="text-[11px] text-forest bg-forest-light px-2.5 py-0.5 rounded-full font-medium">
              Confidential (Seller & Admin only)
            </span>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setPayoutType('upi')}
              className={`flex-1 py-2 rounded-lg border text-xs font-semibold ${
                payoutType === 'upi' ? 'bg-forest text-white border-forest' : 'border-warm text-charcoal'
              }`}
            >
              UPI ID (Instant Transfer)
            </button>
            <button
              type="button"
              onClick={() => setPayoutType('bank_account')}
              className={`flex-1 py-2 rounded-lg border text-xs font-semibold ${
                payoutType === 'bank_account' ? 'bg-forest text-white border-forest' : 'border-warm text-charcoal'
              }`}
            >
              Bank Account (NEFT / IMPS)
            </button>
          </div>

          {payoutType === 'upi' ? (
            <div>
              <label className="block text-charcoal-muted mb-1 text-xs font-medium">UPI VPA Address</label>
              <input
                type="text"
                placeholder="e.g. yourname@okhdfcbank or yourphone@upi"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-xs text-charcoal focus:outline-none focus:border-forest font-mono"
                required
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-charcoal-muted mb-1 font-medium">Account Holder Name</label>
                <input
                  type="text"
                  value={bankDetails.accountHolderName}
                  onChange={(e) => setBankDetails({ ...bankDetails, accountHolderName: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2 text-charcoal"
                  required
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 font-medium">Account Number</label>
                <input
                  type="text"
                  value={bankDetails.accountNumber}
                  onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2 text-charcoal font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 font-medium">IFSC Code</label>
                <input
                  type="text"
                  value={bankDetails.ifscCode}
                  onChange={(e) => setBankDetails({ ...bankDetails, ifscCode: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2 text-charcoal font-mono uppercase"
                  required
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 font-medium">Bank Name</label>
                <input
                  type="text"
                  value={bankDetails.bankName}
                  onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2 text-charcoal"
                  required
                />
              </div>
            </div>
          )}
        </div>

        <Button type="submit" variant="primary" size="lg" isLoading={isSaving} className="w-full text-base">
          Save Settings & Open Seller Studio
        </Button>
      </form>
    </div>
  );
}

