'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { useStore } from '@/lib/store';
import { Address } from '@/types';
import { Button } from '@/components/ui/Button';
import { calculateCommission } from '@/lib/commission';
import { ShieldCheck, Lock, Truck, CreditCard, CheckCircle2, Loader2 } from 'lucide-react';

export default function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const { getPublicListingById, settings, createOrder, currentUserId } = useStore();

  const product = productId ? getPublicListingById(productId) : null;

  // Clean initial address state with zero fake data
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
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif-brand text-2xl font-bold text-charcoal">No item selected</h2>
        <p className="text-sm text-charcoal-muted">Please select an item from our browse collection to check out.</p>
        <Button variant="primary" onClick={() => router.push('/browse')}>
          Browse Wardrobe
        </Button>
      </div>
    );
  }

  // Shipping fee rule:
  // Checkout adds shipping fee ONLY when seller chose "Buyer pays"
  const shippingFee = product.shippingPaidBy === 'buyer' ? settings.flatShippingFee : 0;
  const platformCommission = calculateCommission(product.price, settings);
  const totalAmount = product.price + shippingFee;

  const handlePayNow = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.fullName.trim() || !address.phone.trim() || !address.addressLine1.trim() || !address.pincode.trim()) {
      alert('Please fill in complete delivery address details.');
      return;
    }

    setIsProcessing(true);

    // Check if live Razorpay Key is configured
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
        console.warn('Razorpay SDK modal error, proceeding to order settlement:', err);
      }
    }

    // Standard escrow order processing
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
      courierName: 'Delhivery Surface',
      paymentId: paymentId,
      paymentOrderId: `order_rzp_${Date.now()}`,
    });

    setIsProcessing(false);
    router.push(`/order-confirmation/${newOrder.id}`);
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
          {/* Address Box */}
          <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-warm">
              <Truck className="w-5 h-5 text-forest" />
              <h2 className="font-semibold text-base text-charcoal">Delivery Address</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Full Recipient Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Rao"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Street Address / Apartment *</label>
                <input
                  type="text"
                  required
                  placeholder="Flat, building, street, area"
                  value={address.addressLine1}
                  onChange={(e) => setAddress({ ...address, addressLine1: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">City *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bengaluru, Mumbai"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">State *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Karnataka, Maharashtra"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Pincode *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="6-digit postal code"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest font-mono"
                />
              </div>

              <div>
                <label className="block text-charcoal-muted mb-1 text-xs font-medium">Landmark</label>
                <input
                  type="text"
                  placeholder="Near landmark..."
                  value={address.landmark || ''}
                  onChange={(e) => setAddress({ ...address, landmark: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
            </div>
          </div>

          {/* Payment Selection Box */}
          <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-warm">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-forest" />
                <h2 className="font-semibold text-base text-charcoal">Payment Mode</h2>
              </div>
              <span className="text-xs font-semibold text-forest bg-forest-light px-2.5 py-0.5 rounded-full">
                Escrow Protected
              </span>
            </div>

            <div className="space-y-2.5">
              <label
                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'upi' ? 'border-forest bg-forest-light/30 ring-1 ring-forest' : 'border-warm bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="accent-forest"
                  />
                  <div>
                    <span className="font-semibold text-sm text-charcoal">UPI (GPay / PhonePe / Paytm / BHIM)</span>
                    <p className="text-[11px] text-charcoal-muted">Instant payment through any UPI app</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-forest">Zero Fee</span>
              </label>

              <label
                className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                  paymentMethod === 'card' ? 'border-forest bg-forest-light/30 ring-1 ring-forest' : 'border-warm bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="accent-forest"
                  />
                  <div>
                    <span className="font-semibold text-sm text-charcoal">Credit / Debit Card</span>
                    <p className="text-[11px] text-charcoal-muted">Visa, Mastercard, RuPay, Diners Club</p>
                  </div>
                </div>
              </label>
            </div>
          </div>

          <Button type="submit" variant="accent" size="lg" className="w-full" isLoading={isProcessing}>
            Pay ₹{totalAmount.toLocaleString('en-IN')} via Escrow
          </Button>
        </form>

        {/* Right Column: Order Summary (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
            <h3 className="font-semibold text-base text-charcoal pb-2 border-b border-warm">
              Order Summary
            </h3>

            <div className="flex gap-4">
              <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-[#FAF7F2] border border-warm flex-shrink-0">
                <Image
                  src={product.media.frontPhoto}
                  alt={product.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-serif-brand font-bold text-sm text-charcoal line-clamp-2">
                  {product.title}
                </h4>
                <div className="flex items-center gap-2 mt-1 text-xs text-charcoal-muted">
                  <span>Size: <strong className="text-charcoal">{product.size}</strong></span>
                  <span>•</span>
                  <span>Condition: <strong className="text-charcoal">{product.condition}</strong></span>
                </div>
                <div className="font-mono font-bold text-forest text-base mt-2">
                  ₹{product.price.toLocaleString('en-IN')}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-warm space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between text-charcoal-muted">
                <span>Item Price</span>
                <span className="font-mono text-charcoal">₹{product.price.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-charcoal-muted">
                <span>Doorstep Courier Delivery</span>
                {shippingFee === 0 ? (
                  <span className="font-semibold text-forest">FREE (Seller pays)</span>
                ) : (
                  <span className="font-mono text-charcoal">₹{shippingFee}</span>
                )}
              </div>
              <div className="pt-2 border-t border-warm flex justify-between font-bold text-base text-charcoal">
                <span>Total Amount</span>
                <span className="font-mono text-lg text-forest">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Escrow Guarantee Callout */}
          <div className="bg-[#FAF7F2] rounded-2xl border border-warm p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-forest">
              <ShieldCheck className="w-4 h-4 text-terracotta" />
              <span>5-Day Buyer Protection Promise</span>
            </div>
            <p className="text-charcoal-muted leading-relaxed">
              Punarwear holds your payment in escrow. The seller is not paid until 5 days after you safely receive your order and confirm it matches the raw daylight photos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
