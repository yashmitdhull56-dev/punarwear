import React from 'react';
import { ItemCondition, ListingStatus, OrderStatus } from '@/types';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'forest' | 'terracotta' | 'neutral' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'sm',
  className = '',
}) => {
  const variantStyles = {
    forest: 'bg-forest-light text-forest border border-forest/20',
    terracotta: 'bg-terracotta-light text-terracotta border border-terracotta/20',
    neutral: 'bg-white text-charcoal border border-warm',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border border-amber-200',
    error: 'bg-rose-50 text-rose-700 border border-rose-200',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 rounded-full font-medium',
    md: 'text-xs px-3 py-1 rounded-full font-medium',
  };

  return (
    <span className={`inline-flex items-center gap-1 ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}>
      {children}
    </span>
  );
};

export const ConditionBadge: React.FC<{ condition: ItemCondition }> = ({ condition }) => {
  switch (condition) {
    case 'New with tags':
      return <Badge variant="success">★ New with tags</Badge>;
    case 'Like new':
      return <Badge variant="forest">Like new</Badge>;
    case 'Good':
      return <Badge variant="neutral">Good condition</Badge>;
    case 'Fair':
      return <Badge variant="warning">Fair condition</Badge>;
    default:
      return <Badge variant="neutral">{condition}</Badge>;
  }
};

export const ListingStatusBadge: React.FC<{ status: ListingStatus }> = ({ status }) => {
  switch (status) {
    case 'live':
      return <Badge variant="success">Live</Badge>;
    case 'pending':
      return <Badge variant="warning">Pending Review</Badge>;
    case 'sold':
      return <Badge variant="forest">Sold</Badge>;
    case 'rejected':
      return <Badge variant="error">Rejected</Badge>;
    case 'removed':
      return <Badge variant="error">Removed (24h)</Badge>;
    case 'draft':
      return <Badge variant="neutral">Draft</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};

export const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
  switch (status) {
    case 'placed':
    case 'paid':
      return <Badge variant="warning">Order Confirmed</Badge>;
    case 'pickup_scheduled':
      return <Badge variant="forest">Pickup Scheduled</Badge>;
    case 'picked_up':
      return <Badge variant="forest">Picked Up</Badge>;
    case 'delivered':
      return <Badge variant="success">Delivered</Badge>;
    case 'return_window':
      return <Badge variant="warning">5-Day Return Window</Badge>;
    case 'payout_eligible':
      return <Badge variant="forest">Payout Eligible</Badge>;
    case 'paid_out':
      return <Badge variant="success">Paid Out</Badge>;
    case 'return_requested':
      return <Badge variant="terracotta">Return Requested</Badge>;
    case 'return_approved':
      return <Badge variant="success">Return Approved</Badge>;
    case 'return_rejected':
      return <Badge variant="error">Return Rejected</Badge>;
    case 'refunded':
      return <Badge variant="neutral">Refunded</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};

