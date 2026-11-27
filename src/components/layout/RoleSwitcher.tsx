'use client';

import React from 'react';
import { useStore } from '@/lib/store';
import { UserRole } from '@/types';
import { Shield, ShoppingBag, Store } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { currentRole, setRole, sellers } = useStore();

  const activeSeller = sellers[0];
  const warningCount = activeSeller?.warningsCount || 0;

  return (
    <div className="flex items-center gap-1 bg-[#F0EDE6] p-1 rounded-full border border-warm text-xs font-medium">
      <button
        onClick={() => setRole('buyer')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
          currentRole === 'buyer'
            ? 'bg-forest text-white shadow-sm font-semibold'
            : 'text-charcoal-muted hover:text-charcoal'
        }`}
        title="View as Buyer (Browse, Purchase, Track, Returns)"
      >
        <ShoppingBag className="w-3.5 h-3.5" />
        <span>Buyer</span>
      </button>

      <button
        onClick={() => setRole('seller')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
          currentRole === 'seller'
            ? 'bg-forest text-white shadow-sm font-semibold'
            : 'text-charcoal-muted hover:text-charcoal'
        }`}
        title="View as Seller (List Items, Ship Orders, Payouts)"
      >
        <Store className="w-3.5 h-3.5" />
        <span>Seller</span>
        {warningCount > 0 && (
          <span className="w-2 h-2 rounded-full bg-terracotta" title={`${warningCount} warning`} />
        )}
      </button>

      <button
        onClick={() => setRole('admin')}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all ${
          currentRole === 'admin'
            ? 'bg-terracotta text-white shadow-sm font-semibold'
            : 'text-charcoal-muted hover:text-charcoal'
        }`}
        title="View as Admin (Review queue, Returns, Payouts, Settings)"
      >
        <Shield className="w-3.5 h-3.5" />
        <span>Admin</span>
      </button>
    </div>
  );
};

