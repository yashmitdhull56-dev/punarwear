'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { Address } from '@/types';
import { Button } from '@/components/ui/Button';
import { calculateCommission, calculateSellerPayout } from '@/lib/commission';
import { ShieldCheck, Lock, Truck, CreditCard, CheckCircle2 } from 'lucide-react';

export default function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const { getPublicListingById, settings, createOrder, currentUserId } = useStore();

  const product = productId ? getPublicListingById(productId) : null;

  // Address form state
  const [address, setAddress] = useState<Address>({
    fullName: 'Neha Sharma',
    phone: '9988776655',
    addressLine1: 'B-102, Palm Springs Apartments',
    addressLine2: 'Golf Course Road',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122002',
    landmark: 'Opposite DLF Phase 5',
  });

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!product) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-brand text-2xl font-bold text-charcoal">No item selected</h2>
        <p className="text-sm text-charcoal-muted">Please select an item from our browse collection to check out.</p>
        <Button variant="primary" onClick={() => router.push('/browse')}>
          Browse Wardrobe
        </Button>
      </div>
    );
  }

  // Shipping fee calculation rule:
  // Checkout adds shipping fee ONLY when seller chose "Buyer pays"
  const shippingFee = product.shippingPaidBy === 'buyer' ? settings.flatShippingFee : 0;
  const platformCommission = calculateCommission(product.price, settings);
  const totalAmount = product.price + shippingFee;

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName || !address.phone || !address.addressLine1 || !address.pincode) {
      alert('Please fill in complete delivery address details.');
      return;
    }

    setIsProcessing(true);

    // Simulate Razorpay payment order & verification
    setTimeout(() => {
      const newOrder = createOrder({
        buyerId: currentUserId,
        listingId: product.id,
        listing: product,
        itemPrice: product.price,
        shippingFee: settings.flatShippingFee,
        shippingPaidBy: product.shippingPaidBy,
        commissionAmount: platformCommission,
        totalAmountPaid: totalAmount,
        status: 'paid', // money held in escrow
        shippingAddress: address,
        trackingNumber: `PNR-DEL-${Math.floor(10000000 + Math.random() * 90000000)}`,
        courierName: 'Delhivery Surface',
        paymentId: `pay_rzp_${Date.now()}`,
        paymentOrderId: `order_rzp_${Date.now()}`,
      });

      setIsProcessing(false);
      router.push(`/order-confirmation/${newOrder.id}`);
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
          Secure Escrow Checkout
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
          Payment is held safely by Punarwear until 5 days after delivery. Zero seller contact exchange.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Delivery Address & Payment Method (7 cols) */}
        <form onSubmit={handlePayNow} className="lg:col-span-7 space-y-6">
          
          {/* Delivery Address Card */}
          <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-warm">
              <Truck className="w-5 h-5 text-forest" />
              <h2 className="font-semibold text-base text-charcoal">Delivery Address (Doorstep Courier)</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Full Name</label>
                <input
                  type="text"
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Phone Number (For Courier OTP)</label>
                <input
                  type="tel"
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Address Line 1 (House, Street, Building)</label>
                <input
                  type="text"
                  required
                  value={address.addressLine1}
                  onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">City</label>
                <input
                  type="text"
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">State</label>
                <input
                  type="text"
                  required
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Pincode (India)</label>
                <input
                  type="text"
                  required
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest font-mono"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Landmark (Optional)</label>
                <input
                  type="text"
                  value={address.landmark || ''}
                  onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
            </div>
          </div>

          {/* Razorpay Payment Mode Selection */}
          <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-warm">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-forest" />
                <h2 className="font-semibold text-base text-charcoal">Payment Method (Razorpay Test Mode)</h2>
              </div>
              <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                100% Escrow
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-forest bg-forest-light text-forest font-semibold'
                    : 'border-warm bg-white text-charcoal hover:border-charcoal'
                }`}
              >
                <span className="block text-sm">UPI / QR</span>
                <span className="text-[10px] text-charcoal-muted">GPay, PhonePe, Paytm</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'card'
                    ? 'border-forest bg-forest-light text-forest font-semibold'
                    : 'border-warm bg-white text-charcoal hover:border-charcoal'
                }`}
              >
                <span className="block text-sm">Cards</span>
                <span className="text-[10px] text-charcoal-muted">Visa, Master, RuPay</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('netbanking')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  paymentMethod === 'netbanking'
                    ? 'border-forest bg-forest-light text-forest font-semibold'
                    : 'border-warm bg-white text-charcoal hover:border-charcoal'
                }`}
              >
                <span className="block text-sm">NetBanking</span>
                <span className="text-[10px] text-charcoal-muted">All Indian Banks</span>
              </button>
            </div>

            <p className="text-[11px] text-charcoal-muted flex items-center gap-1.5 pt-2">
              <Lock className="w-3.5 h-3.5 text-forest flex-shrink-0" />
              <span>Razorpay 256-bit SSL encrypted. Payment is held by Punarwear until 5 days after delivery.</span>
            </p>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isProcessing}
            className="w-full text-base font-semibold shadow-md"
          >
            Pay ₹{totalAmount.toLocaleString('en-IN')} with Escrow Protection
          </Button>
        </form>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
            <h3 className="font-semibold text-base text-charcoal pb-3 border-b border-warm">
              Order Summary
            </h3>

            {/* Product snippet */}
            <div className="flex gap-3 items-center">
              <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                <Image
                  src={product.media.frontPhoto}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-semibold text-charcoal truncate">{product.title}</h4>
                <p className="text-[11px] text-charcoal-muted mt-0.5">
                  Size {product.size} • {product.condition}
                </p>
                <p className="text-xs font-bold text-forest mt-1">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            {/* Bill breakdown */}
            <div className="space-y-2 pt-3 border-t border-warm text-xs text-charcoal">
              <div className="flex justify-between">
                <span className="text-charcoal-muted">Item Price</span>
                <span>₹{product.price.toLocaleString('en-IN')}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-charcoal-muted">
                  Delivery Fee ({product.shippingPaidBy === 'seller' ? 'Seller Paid' : 'Buyer Paid'})
                </span>
                <span>
                  {shippingFee === 0 ? (
                    <strong className="text-forest">FREE</strong>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>

              <div className="flex justify-between text-emerald-800 bg-emerald-50 p-2 rounded-lg text-[11px]">
                <span>Platform Listing & Inspection Fee</span>
                <span className="font-bold">FREE (₹0)</span>
              </div>

              <div className="pt-2 border-t border-warm flex justify-between font-bold text-sm text-charcoal">
                <span>Total Payable</span>
                <span className="text-forest text-base">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Guarantee Checklist */}
          <div className="bg-[#FAF7F2] rounded-2xl border border-warm p-4 space-y-2 text-xs text-charcoal-muted">
            <div className="flex items-center gap-2 text-forest font-semibold text-xs">
              <ShieldCheck className="w-4 h-4 text-forest" />
              <span>Punarwear Safe-Resale Pledge</span>
            </div>
            <ul className="space-y-1.5 pl-5 list-disc text-[11px]">
              <li>5-day return window starts upon physical package delivery.</li>
              <li>Money is withheld from the seller until the return window closes.</li>
              <li>Doorstep pickup and tracking handled by Punarwear logistics.</li>
              <li>Zero seller contact or data shared.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

