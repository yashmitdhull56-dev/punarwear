import React from 'react';
import OrderConfirmationClient from './OrderConfirmationClient';

interface OrderConfirmationPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: OrderConfirmationPageProps) {
  const { id } = await params;
  return {
    title: `Order Confirmed ${id} | Punarwear`,
    description: 'Order confirmed and held in escrow protection.',
  };
}

export default async function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const { id } = await params;
  return <OrderConfirmationClient orderId={id} />;
}

