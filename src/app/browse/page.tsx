import React, { Suspense } from 'react';
import BrowseClient from './BrowseClient';

export const metadata = {
  title: 'Browse Pre-Owned Indian Fashion | Punarwear',
  description: 'Explore verified pre-owned ethnic wear, sarees, jackets, and dresses with raw daylight media and 5-day return protection.',
};

export default function BrowsePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-charcoal-muted">
          Loading collection...
        </div>
      }
    >
      <BrowseClient />
    </Suspense>
  );
}

