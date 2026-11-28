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
    forest: 'bg-[#EBF3EF] text-[#1F4D3A] border border-[#1F4D3A]/20',
    terracotta: 'bg-[#FBF0ED] text-[#C8553D] border border-[#C8553D]/25',
    neutral: 'bg-white text-[#444444] border border-[#E5E1DA]',
    success: 'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]',
    warning: 'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A]',
    error: 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 rounded-[2px] font-semibold tracking-wider uppercase',
    md: 'text-[11px] px-2.5 py-1 rounded-[2px] font-semibold tracking-wider uppercase',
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
      return <Badge variant="success">New with tags</Badge>;
    case 'Like new':
      return <Badge variant="forest">Like new</Badge>;
    case 'Good':
      return <Badge variant="neutral">Good</Badge>;
    case 'Fair':
      return <Badge variant="warning">Fair</Badge>;
    default:
      return <Badge variant="neutral">{condition}</Badge>;
  }
};

export const ListingStatusBadge: React.FC<{ status: ListingStatus }> = ({ status }) => {
  switch (status) {
    case 'live':
      return <Badge variant="success">Live</Badge>;
    case 'pending':
      return <Badge variant="warning">In Review</Badge>;
    case 'sold':
      return <Badge variant="neutral">Sold</Badge>;
    case 'removed':
      return <Badge variant="error">Removed</Badge>;
    case 'rejected':
      return <Badge variant="error">Declined</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};

export const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
  switch (status) {
    case 'placed':
    case 'paid':
      return <Badge variant="forest">Escrow Held</Badge>;
    case 'pickup_scheduled':
      return <Badge variant="neutral">Pickup Assigned</Badge>;
    case 'picked_up':
      return <Badge variant="neutral">In Transit</Badge>;
    case 'delivered':
      return <Badge variant="success">Delivered</Badge>;
    case 'return_window':
      return <Badge variant="warning">5-Day Inspection</Badge>;
    case 'payout_eligible':
      return <Badge variant="success">Payout Ready</Badge>;
    case 'paid_out':
      return <Badge variant="success">Transferred</Badge>;
    case 'return_requested':
      return <Badge variant="error">Dispute Open</Badge>;
    case 'return_approved':
      return <Badge variant="error">Return Approved</Badge>;
    case 'return_rejected':
      return <Badge variant="neutral">Return Rejected</Badge>;
    case 'refunded':
      return <Badge variant="error">Refunded</Badge>;
    default:
      return <Badge variant="neutral">{status}</Badge>;
  }
};
