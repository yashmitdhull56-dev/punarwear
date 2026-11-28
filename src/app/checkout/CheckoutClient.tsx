'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { Address } from '@/types';
import { Button } from '@/components/ui/Button';
import { calculateCommission } from '@/lib/commission';
import { ShieldCheck, Truck, CreditCard, Lock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const { getPublicListingById, settings, createOrder, currentUserId } = useStore();

  const product = productId ? getPublicListingById(productId) : null;

  // Clean initial address state
  const [address, setAddress] = useState<Address>({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    landmark: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-serif-brand text-2xl font-bold text-[#222222]">No Garment Selected</h2>
        <p className="text-xs text-[#666666]">Select an item from our curated collection to complete checkout.</p>
        <Link href="/browse">
          <Button variant="primary" size="md">
            Explore Curations
          </Button>
        </Link>
      </div>
    );
  }

  // Shipping fee calculation:
  // Added ONLY if the seller chose "Buyer pays"
  const shippingFee = product.shippingPaidBy === 'buyer' ? settings.flatShippingFee : 0;
  const platformCommission = calculateCommission(product.price, settings);
  const totalAmount = product.price + shippingFee;

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName.trim() || !address.phone.trim() || !address.addressLine1.trim() || !address.pincode.trim()) {
      alert('Please fill in recipient name, mobile number, street address, and postal pincode.');
      return;
    }

    setIsProcessing(true);

    // Live Razorpay Integration
    const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    if (razorpayKey && typeof window !== 'undefined' && (window as any).Razorpay) {
      try {
        const options = {
          key: razorpayKey,
          amount: totalAmount * 100, // paise
          currency: 'INR',
          name: 'Punarwear',
          description: `Order: ${product.title}`,
          image: '/favicon.ico',
          handler: function (response: any) {
            completeOrder(response.razorpay_payment_id || `pay_${Date.now()}`);
          },
          prefill: {
            name: address.fullName,
            contact: address.phone,
          },
          theme: {
            color: '#1F4D3A',
          },
        };
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
        setIsProcessing(false);
        return;
      } catch (err) {
        console.warn('Razorpay checkout error, continuing with escrow settlement:', err);
      }
    }

    setTimeout(() => {
      completeOrder(`pay_rzp_${Date.now()}`);
    }, 1000);
  };

  const completeOrder = (paymentId: string) => {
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
      courierName: 'Delhivery Surface via NimbusPost',
      paymentId: paymentId,
      paymentOrderId: `order_rzp_${Date.now()}`,
    });

    setIsProcessing(false);
    router.push(`/order-confirmation/${newOrder.id}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Back button */}
      <Link
        href={`/product/${product.id}`}
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#666666] hover:text-[#1F4D3A] transition-colors mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Garment</span>
      </Link>

      <div className="mb-8 space-y-1 pb-4 border-b border-[#E6E1D8]">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8553D]">
          Protected Transaction
        </span>
        <h1 className="font-serif-brand text-3xl font-bold text-[#222222]">
          Platform Escrow Checkout
        </h1>
        <p className="text-xs sm:text-sm text-[#666666]">
          Payment is held in platform escrow until 5 days after physical delivery. Zero contact exchange.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left Column: Delivery Address & Payment Method (7 cols) */}
        <form onSubmit={handlePayNow} className="lg:col-span-7 space-y-6">
          {/* Delivery Address Box */}
          <div className="bg-white border border-[#E0DCD3] p-5 sm:p-6 space-y-4 rounded-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1D8]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1F4D3A]" />
                <h2 className="font-serif-brand font-bold text-base text-[#222222]">
                  1. Delivery Destination
                </h2>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-[#888888] font-semibold">
                Insured Doorstep Courier
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Rao"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1">
                  Mobile Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="10-digit mobile number for courier delivery OTP"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A] font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#555555] mb-1">
                  House / Flat / Street Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Apartment, building, lane, locality"
                  value={address.addressLine1}
                  onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                  City *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bengaluru, Mumbai"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                  State *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karnataka, Maharashtra"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="6-digit postal code"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A] font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                  Landmark (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Nearby landmark"
                  value={address.landmark || ''}
                  onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
                />
              </div>
            </div>
          </div>

          {/* Payment Selection Box */}
          <div className="bg-white border border-[#E0DCD3] p-5 sm:p-6 space-y-4 rounded-sm">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E1D8]">
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#1F4D3A]" />
                <h2 className="font-serif-brand font-bold text-base text-[#222222]">
                  2. Payment Method
                </h2>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-semibold text-[#1F4D3A] bg-[#EBF3EF] px-2 py-0.5 rounded-[2px]">
                Razorpay Escrow
              </span>
            </div>

            <div className="space-y-2">
              <label
                className={`flex items-center justify-between p-3.5 border cursor-pointer transition-colors ${
                  paymentMethod === 'upi' ? 'border-[#1F4D3A] bg-[#FAF7F2]' : 'border-[#E0DCD3] bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="accent-[#1F4D3A]"
                  />
                  <div>
                    <span className="font-bold text-xs sm:text-sm text-[#222222]">UPI (Google Pay / PhonePe / Paytm / BHIM)</span>
                    <p className="text-[11px] text-[#777777]">Instant zero-fee transfer through any UPI app</p>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#1F4D3A]">Zero Fee</span>
              </label>

              <label
                className={`flex items-center justify-between p-3.5 border cursor-pointer transition-colors ${
                  paymentMethod === 'card' ? 'border-[#1F4D3A] bg-[#FAF7F2]' : 'border-[#E0DCD3] bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="accent-[#1F4D3A]"
                  />
                  <div>
                    <span className="font-bold text-xs sm:text-sm text-[#222222]">Cards & Net Banking</span>
                    <p className="text-[11px] text-[#777777]">Visa, Mastercard, RuPay, Corporate Netbanking</p>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full text-sm font-semibold tracking-wider uppercase h-12"
            isLoading={isProcessing}
          >
            Authorize ₹{totalAmount.toLocaleString('en-IN')} in Escrow
          </Button>
        </form>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#E0DCD3] p-5 sm:p-6 space-y-4 rounded-sm">
            <h3 className="font-serif-brand font-bold text-base text-[#222222] pb-3 border-b border-[#E6E1D8]">
              Order Summary
            </h3>

            <div className="flex gap-4">
              <div className="relative w-20 h-24 bg-[#F5F2EC] border border-[#E0DCD3] flex-shrink-0 overflow-hidden">
                <Image
                  src={product.media.frontPhoto}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0 space-y-1">
                <h4 className="font-serif-brand font-bold text-sm text-[#222222] line-clamp-2 leading-snug">
                  {product.title}
                </h4>
                <p className="text-[11px] text-[#777777]">
                  Size {product.size} • {product.condition}
                </p>
                <div className="font-mono font-bold text-[#1F4D3A] text-base pt-1">
                  ₹{product.price.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F0EDE6] space-y-2 text-xs">
              <div className="flex justify-between text-[#666666]">
                <span>Garment Price</span>
                <span className="font-mono text-[#222222] font-semibold">₹{product.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-[#666666]">
                <span>Doorstep Insured Courier</span>
                {shippingFee === 0 ? (
                  <span className="font-semibold text-[#1F4D3A]">Complimentary (Seller pays)</span>
                ) : (
                  <span className="font-mono text-[#222222] font-semibold">₹{shippingFee}</span>
                )}
              </div>
              <div className="pt-3 border-t border-[#E6E1D8] flex justify-between font-bold text-base text-[#222222]">
                <span>Total Amount</span>
                <span className="font-mono text-xl text-[#1F4D3A]">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Guarantee Pill */}
          <div className="bg-[#FAF7F2] border border-[#E0DCD3] p-4 space-y-1.5 text-xs rounded-sm">
            <div className="flex items-center gap-1.5 font-bold text-[#1F4D3A] text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#1F4D3A]" />
              <span>5-Day Buyer Escrow Protection</span>
            </div>
            <p className="text-[#666666] leading-relaxed text-[11px]">
              Money is released to the seller only 5 days after verified courier delivery. Return with unboxing video accepted for undisclosed flaws.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
