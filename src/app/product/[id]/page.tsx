import React from 'react';
import ProductDetailsClient from './ProductDetailsClient';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params;
  return {
    title: `Pre-owned Item ${id} | Punarwear`,
    description: 'Verified pre-loved Indian fashion item with raw daylight video and 5-day buyer escrow protection.',
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  return <ProductDetailsClient productId={id} />;
}

