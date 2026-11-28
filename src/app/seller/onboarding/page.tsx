'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { Address } from '@/types';
import { Button } from '@/components/ui/Button';
import { Store, Truck, CreditCard, ShieldCheck, MapPin, CheckCircle2 } from 'lucide-react';

export default function SellerOnboardingPage() {
  const router = useRouter();
  const { sellers, updateSellerProfile, setRole, currentUserId } = useStore();
  const currentSeller = sellers[0];

  const [businessName, setBusinessName] = useState(currentSeller?.businessOrDisplayName || '');
  const [phone, setPhone] = useState(currentSeller?.phone || '');
  const [shippingPref, setShippingPref] = useState<'seller' | 'buyer'>(currentSeller?.shippingPreference || 'buyer');
  const [payoutType, setPayoutType] = useState<'upi' | 'bank_account'>(currentSeller?.payoutType || 'upi');
  const [upiId, setUpiId] = useState(currentSeller?.payoutUpiId || '');

  const [bankDetails, setBankDetails] = useState({
    accountHolderName: currentSeller?.payoutBankDetails?.accountHolderName || '',
    accountNumber: currentSeller?.payoutBankDetails?.accountNumber || '',
    ifscCode: currentSeller?.payoutBankDetails?.ifscCode || '',
    bankName: currentSeller?.payoutBankDetails?.bankName || '',
  });

  const [pickupAddress, setPickupAddress] = useState<Address>(
    currentSeller?.pickupAddress || {
      fullName: '',
      phone: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      pincode: '',
      landmark: '',
    }
  );

  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickupAddress.fullName || !pickupAddress.phone || !pickupAddress.addressLine1 || !pickupAddress.pincode) {
      alert('Please fill in complete pickup address for couriers.');
      return;
    }

    if (payoutType === 'upi' && !upiId.trim()) {
      alert('Please enter your valid UPI ID for automatic earnings payouts.');
      return;
    }

    if (payoutType === 'bank_account' && (!bankDetails.accountNumber || !bankDetails.ifscCode)) {
      alert('Please enter your bank account number and IFSC code.');
      return;
    }

    setIsSaving(true);

    const sellerId = currentSeller?.id || `seller_${currentUserId}`;
    updateSellerProfile(sellerId, {
      businessOrDisplayName: businessName.trim() || pickupAddress.fullName,
      phone: phone.trim() || pickupAddress.phone,
      shippingPreference: shippingPref,
      payoutType,
      payoutUpiId: upiId.trim(),
      payoutBankDetails: payoutType === 'bank_account' ? bankDetails : undefined,
      pickupAddress: {
        ...pickupAddress,
        fullName: pickupAddress.fullName.trim(),
        phone: pickupAddress.phone.trim(),
      },
    });

    setRole('seller');
    setTimeout(() => {
      setIsSaving(false);
      alert('Seller profile configured! You can now list items.');
      router.push('/seller/dashboard');
    }, 400);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      {/* Title */}
      <div>
        <span className="text-[10px] tracking-widest uppercase font-semibold text-charcoal/60 block mb-1">
          Seller Authentication & Settlement
        </span>
        <h1 className="font-serif-brand text-2xl sm:text-4xl font-normal tracking-tight text-charcoal">
          Configure Resale Profile
        </h1>
        <p className="text-xs text-charcoal/60 mt-1 font-light leading-relaxed">
          Doorstep courier pickup address and confidential payout channel. 
          <strong className="text-forest font-medium"> Your personal identity is strictly anonymous and never visible to buyers.</strong>
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* 1. Doorstep Pickup Address */}
        <div className="bg-white rounded-sm border border-warm/80 p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-warm/80">
            <MapPin className="w-4 h-4 text-forest" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">Doorstep Pickup Location</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Pickup Contact Person *</label>
              <input
                type="text"
                required
                placeholder="Full Legal Name"
                value={pickupAddress.fullName}
                onChange={(e) => setPickupAddress({ ...pickupAddress, fullName: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Pickup Phone *</label>
              <input
                type="tel"
                required
                placeholder="10-digit mobile number"
                value={pickupAddress.phone}
                onChange={(e) => setPickupAddress({ ...pickupAddress, phone: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest font-mono"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Premises / Flat / Street *</label>
              <input
                type="text"
                required
                placeholder="e.g. Flat 301, Silver Oak Apts, 12th Main"
                value={pickupAddress.addressLine1}
                onChange={(e) => setPickupAddress({ ...pickupAddress, addressLine1: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">City *</label>
              <input
                type="text"
                required
                placeholder="e.g. Bengaluru, Mumbai, Delhi"
                value={pickupAddress.city}
                onChange={(e) => setPickupAddress({ ...pickupAddress, city: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">State *</label>
              <input
                type="text"
                required
                placeholder="e.g. Karnataka, Maharashtra"
                value={pickupAddress.state}
                onChange={(e) => setPickupAddress({ ...pickupAddress, state: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Pincode *</label>
              <input
                type="text"
                required
                maxLength={6}
                placeholder="6-digit postal code"
                value={pickupAddress.pincode}
                onChange={(e) => setPickupAddress({ ...pickupAddress, pincode: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest font-mono"
              />
            </div>

            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Landmark (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Near Metro Pillar 140"
                value={pickupAddress.landmark || ''}
                onChange={(e) => setPickupAddress({ ...pickupAddress, landmark: e.target.value })}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>
          </div>
        </div>

        {/* 2. Shipping Fee Preference */}
        <div className="bg-white rounded-sm border border-warm/80 p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-warm/80">
            <Truck className="w-4 h-4 text-forest" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">Shipping Allocation Preference</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label
              className={`p-4 rounded-sm border cursor-pointer transition-all flex flex-col justify-between ${
                shippingPref === 'buyer'
                  ? 'border-forest bg-forest/5'
                  : 'border-warm/80 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="shippingPref"
                  checked={shippingPref === 'buyer'}
                  onChange={() => setShippingPref('buyer')}
                  className="mt-1 accent-forest"
                />
                <div>
                  <h3 className="font-semibold text-xs text-charcoal uppercase tracking-wider">Buyer Pays Shipping</h3>
                  <p className="text-xs text-charcoal/60 mt-1 leading-relaxed font-light">
                    Courier fee is borne by the buyer at checkout. Zero logistics deduction from your sale price.
                  </p>
                </div>
              </div>
            </label>

            <label
              className={`p-4 rounded-sm border cursor-pointer transition-all flex flex-col justify-between ${
                shippingPref === 'seller'
                  ? 'border-forest bg-forest/5'
                  : 'border-warm/80 bg-white'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="shippingPref"
                  checked={shippingPref === 'seller'}
                  onChange={() => setShippingPref('seller')}
                  className="mt-1 accent-forest"
                />
                <div>
                  <h3 className="font-semibold text-xs text-charcoal uppercase tracking-wider">Free Delivery to Buyer</h3>
                  <p className="text-xs text-charcoal/60 mt-1 leading-relaxed font-light">
                    Listing shows Free Delivery badge to buyers. The flat courier fee is deducted from your final payout.
                  </p>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* 3. Confidential Payout Channel */}
        <div className="bg-white rounded-sm border border-warm/80 p-6 space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-warm/80">
            <CreditCard className="w-4 h-4 text-forest" />
            <h2 className="text-xs font-semibold uppercase tracking-wider text-charcoal">Confidential Seller Payout Destination</h2>
          </div>

          <div className="flex gap-6 border-b border-warm/80 pb-3">
            <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider cursor-pointer">
              <input
                type="radio"
                name="payoutType"
                checked={payoutType === 'upi'}
                onChange={() => setPayoutType('upi')}
                className="accent-forest"
              />
              <span>UPI ID (Instant VPA Settlement)</span>
            </label>

            <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider cursor-pointer">
              <input
                type="radio"
                name="payoutType"
                checked={payoutType === 'bank_account'}
                onChange={() => setPayoutType('bank_account')}
                className="accent-forest"
              />
              <span>Bank Account (NEFT / IMPS)</span>
            </label>
          </div>

          {payoutType === 'upi' ? (
            <div>
              <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Your UPI ID (VPA) *</label>
              <input
                type="text"
                placeholder="e.g. mobile@upi or yourname@okhdfcbank"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest font-mono"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Account Holder Name *</label>
                <input
                  type="text"
                  placeholder="As per bank record"
                  value={bankDetails.accountHolderName}
                  onChange={(e) => setBankDetails({ ...bankDetails, accountHolderName: e.target.value })}
                  className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Account Number *</label>
                <input
                  type="password"
                  placeholder="Enter bank account number"
                  value={bankDetails.accountNumber}
                  onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                  className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest font-mono"
                />
              </div>

              <div>
                <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">IFSC Code *</label>
                <input
                  type="text"
                  placeholder="e.g. HDFC0000240"
                  value={bankDetails.ifscCode}
                  onChange={(e) => setBankDetails({ ...bankDetails, ifscCode: e.target.value.toUpperCase() })}
                  className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest font-mono uppercase"
                />
              </div>

              <div>
                <label className="block text-charcoal/60 mb-1.5 text-[11px] font-medium uppercase tracking-wider">Bank Name *</label>
                <input
                  type="text"
                  placeholder="e.g. HDFC Bank, ICICI Bank, SBI"
                  value={bankDetails.bankName}
                  onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                  className="w-full bg-[#FAF7F2]/60 border border-warm/80 rounded-sm p-3 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="accent" size="lg" isLoading={isSaving}>
            Save Preferences & Open Seller Studio
          </Button>
        </div>
      </form>
    </div>
  );
}
