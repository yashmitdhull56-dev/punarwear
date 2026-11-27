import React from 'react';
import { OrderStatus } from '@/types';
import { CheckCircle2, Circle, Clock, Truck, Package, ShieldCheck, RotateCcw } from 'lucide-react';

interface OrderTimelineProps {
  status: OrderStatus;
  deliveredAt?: string;
  returnWindowEndsAt?: string;
  courierName?: string;
  trackingNumber?: string;
}

export const OrderTimeline: React.FC<OrderTimelineProps> = ({
  status,
  deliveredAt,
  returnWindowEndsAt,
  courierName,
  trackingNumber,
}) => {
  const steps: { key: OrderStatus; label: string; desc: string }[] = [
    { key: 'paid', label: 'Payment Held in Escrow', desc: 'Prepaid securely by Buyer' },
    { key: 'pickup_scheduled', label: 'Doorstep Pickup Assigned', desc: 'Courier assigned to seller address' },
    { key: 'picked_up', label: 'Picked Up & Verified', desc: 'Sealed package received from seller' },
    { key: 'delivered', label: 'Delivered to Buyer', desc: 'Delivered safely with OTP verification' },
    { key: 'return_window', label: '5-Day Return Window', desc: 'Buyer inspection & verification window' },
    { key: 'payout_eligible', label: 'Payout Released to Seller', desc: 'Net payout transferred to UPI / Bank' },
  ];

  const getStepIndex = (st: OrderStatus): number => {
    switch (st) {
      case 'placed':
        return 0;
      case 'paid':
        return 0;
      case 'pickup_scheduled':
        return 1;
      case 'picked_up':
        return 2;
      case 'delivered':
        return 3;
      case 'return_window':
        return 4;
      case 'payout_eligible':
      case 'paid_out':
        return 5;
      case 'return_requested':
      case 'return_approved':
      case 'return_rejected':
      case 'refunded':
        return 4;
      default:
        return 0;
    }
  };

  const currentIndex = getStepIndex(status);

  // Calculate days remaining in 5-day return window if delivered
  let returnDaysRemaining: number | null = null;
  if (deliveredAt && returnWindowEndsAt) {
    const ends = new Date(returnWindowEndsAt).getTime();
    const now = Date.now();
    const diffDays = Math.ceil((ends - now) / (1000 * 60 * 60 * 24));
    returnDaysRemaining = Math.max(0, diffDays);
  }

  const isReturnFlow =
    status === 'return_requested' ||
    status === 'return_approved' ||
    status === 'return_rejected' ||
    status === 'refunded';

  return (
    <div className="bg-white rounded-2xl border border-warm p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-warm">
        <div>
          <h3 className="font-semibold text-base text-charcoal">Order & Shipment Timeline</h3>
          {trackingNumber && (
            <p className="text-xs text-charcoal-muted mt-0.5">
              Courier: <strong className="text-forest">{courierName || 'Delhivery Surface'}</strong> • Tracking: <span className="font-mono text-charcoal">{trackingNumber}</span>
            </p>
          )}
        </div>

        {deliveredAt && returnDaysRemaining !== null && returnDaysRemaining > 0 && !isReturnFlow && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 w-fit font-medium">
            <Clock className="w-3.5 h-3.5 text-amber-700" />
            <span>{returnDaysRemaining} days remaining in 5-day return window</span>
          </div>
        )}
      </div>

      {/* Return Flow Notification Banner if active */}
      {isReturnFlow && (
        <div className="bg-terracotta-light border border-terracotta/30 p-3.5 rounded-xl text-xs text-terracotta-dark space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-terracotta">
            <RotateCcw className="w-4 h-4" />
            <span>Return Request Status: {status.replace('_', ' ').toUpperCase()}</span>
          </div>
          <p className="text-charcoal-muted">
            {status === 'return_requested' && 'Your return request along with photos and unboxing video is being verified by Punarwear Admin.'}
            {status === 'return_approved' && 'Return approved! Courier will pick up the item and refund will be issued.'}
            {status === 'return_rejected' && 'Return reviewed and rejected according to Punarwear verification policy.'}
            {status === 'refunded' && 'Full refund credited to your original payment method.'}
          </p>
        </div>
      )}

      {/* Vertical Timeline Steps */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-warm">
        {steps.map((step, idx) => {
          const isDone = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={step.key} className="relative flex items-start gap-3">
              <div
                className={`absolute -left-6 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                  isDone
                    ? 'bg-forest text-white'
                    : 'bg-white border-2 border-warm text-charcoal-light'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <Circle className="w-2.5 h-2.5 text-charcoal-light" />
                )}
              </div>

              <div>
                <h4
                  className={`text-xs sm:text-sm font-semibold ${
                    isCurrent ? 'text-forest' : isDone ? 'text-charcoal' : 'text-charcoal-light'
                  }`}
                >
                  {step.label}
                </h4>
                <p className="text-xs text-charcoal-muted mt-0.5">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

