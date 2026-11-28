import React from 'react';
import { OrderStatus } from '@/types';
import { CheckCircle2, Circle, Clock, RotateCcw } from 'lucide-react';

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
    <div className="bg-white border border-[#E0DCD3] p-5 sm:p-6 space-y-5 rounded-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E6E1D8]">
        <div>
          <h3 className="font-serif-brand font-bold text-base text-[#222222]">
            Shipment & Escrow Progress
          </h3>
          {trackingNumber && (
            <p className="text-xs text-[#666666] mt-0.5">
              Courier: <strong className="text-[#1F4D3A]">{courierName || 'Delhivery Surface'}</strong> • Tracking: <span className="font-mono text-[#222222]">{trackingNumber}</span>
            </p>
          )}
        </div>

        {deliveredAt && returnDaysRemaining !== null && returnDaysRemaining > 0 && !isReturnFlow && (
          <div className="bg-[#FFFBEB] border border-[#FDE68A] text-[#92400E] text-[11px] px-2.5 py-1 rounded-[2px] flex items-center gap-1.5 w-fit font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>{returnDaysRemaining} days remaining in inspection window</span>
          </div>
        )}
      </div>

      {/* Return Flow Notification */}
      {isReturnFlow && (
        <div className="bg-[#FBF0ED] border border-[#C8553D]/30 p-3.5 text-xs text-[#991B1B] space-y-1 rounded-sm">
          <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
            <RotateCcw className="w-3.5 h-3.5 text-[#C8553D]" />
            <span>Return Request: {status.replace('_', ' ').toUpperCase()}</span>
          </div>
          <p className="text-[#666666]">
            {status === 'return_requested' && 'Your return request with unboxing video is currently being verified by administration.'}
            {status === 'return_approved' && 'Return claim approved. Return courier pickup arranged and refund will be processed.'}
            {status === 'return_rejected' && 'Return reviewed and rejected according to Punarwear verification guidelines.'}
            {status === 'refunded' && 'Full refund credited to your original payment channel.'}
          </p>
        </div>
      )}

      {/* Vertical Steps */}
      <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-px before:bg-[#E0DCD3]">
        {steps.map((step, idx) => {
          const isDone = idx <= currentIndex;
          const isCurrent = idx === currentIndex;

          return (
            <div key={step.key} className="relative flex items-start gap-3">
              <div
                className={`absolute -left-6 mt-0.5 w-4 h-4 rounded-full flex items-center justify-center transition-all ${
                  isDone
                    ? 'bg-[#1F4D3A] text-white'
                    : 'bg-white border border-[#D9D4CB] text-[#888888]'
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3 h-3" />
                ) : (
                  <Circle className="w-2 h-2 text-[#CCCCCC]" />
                )}
              </div>

              <div>
                <h4
                  className={`text-xs sm:text-sm font-semibold ${
                    isCurrent ? 'text-[#1F4D3A]' : isDone ? 'text-[#222222]' : 'text-[#888888]'
                  }`}
                >
                  {step.label}
                </h4>
                <p className="text-xs text-[#666666] mt-0.5">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
