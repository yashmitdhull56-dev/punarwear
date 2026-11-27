import React, { Suspense } from 'react';
import CheckoutClient from './CheckoutClient';

export const metadata = {
  title: 'Secure Escrow Checkout | Punarwear',
  description: 'Complete your purchase with Razorpay escrow protection and insured doorstep delivery.',
};

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-2xl mx-auto px-4 py-20 text-center text-charcoal-muted">
          Loading secure checkout...
        </div>
      }
    >
      <CheckoutClient />
    </Suspense>
  );
}

