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
    <div className="inline-flex items-center rounded-sm border border-[#E0DCD3] bg-white p-0.5 text-[11px] font-medium tracking-wider uppercase">
      <button
        onClick={() => setRole('buyer')}
        className={`px-3 py-1 rounded-[2px] transition-all duration-150 ${
          currentRole === 'buyer'
            ? 'bg-[#1F4D3A] text-white font-semibold'
            : 'text-[#666666] hover:text-[#222222]'
        }`}
        title="Browse and buy pre-owned fashion"
      >
        Buyer
      </button>

      <button
        onClick={() => setRole('seller')}
        className={`px-3 py-1 rounded-[2px] transition-all duration-150 flex items-center gap-1 ${
          currentRole === 'seller'
            ? 'bg-[#1F4D3A] text-white font-semibold'
            : 'text-[#666666] hover:text-[#222222]'
        }`}
        title="Manage wardrobe listings and courier dispatch"
      >
        <span>Seller</span>
        {warningCount > 0 && (
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D]" />
        )}
      </button>

      <button
        onClick={() => setRole('admin')}
        className={`px-3 py-1 rounded-[2px] transition-all duration-150 ${
          currentRole === 'admin'
            ? 'bg-[#C8553D] text-white font-semibold'
            : 'text-[#666666] hover:text-[#222222]'
        }`}
        title="Admin quality review and returns oversight"
      >
        Admin
      </button>
    </div>
  );
};
