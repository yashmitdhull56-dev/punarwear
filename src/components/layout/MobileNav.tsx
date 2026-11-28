'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, Plus, Package, User } from 'lucide-react';
import { useStore } from '@/lib/store';

export const MobileNav: React.FC = () => {
  const pathname = usePathname();
  const { currentRole } = useStore();

  const isHome = pathname === '/';
  const isBrowse = pathname?.startsWith('/browse');
  const isSell = pathname?.startsWith('/seller/listings/new');
  const isOrders = pathname?.startsWith('/account') || pathname?.startsWith('/seller/orders');
  const isDashboard = currentRole === 'admin' ? pathname?.startsWith('/admin') : pathname?.startsWith('/seller');

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E6E1D8] sm:hidden">
      <div className="grid grid-cols-5 h-15 items-center px-1">
        
        {/* 1. Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            isHome ? 'text-[#1F4D3A] font-bold' : 'text-[#777777]'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="text-[9px] mt-1 uppercase tracking-wider">Home</span>
        </Link>

        {/* 2. Browse */}
        <Link
          href="/browse"
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            isBrowse ? 'text-[#1F4D3A] font-bold' : 'text-[#777777]'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span className="text-[9px] mt-1 uppercase tracking-wider">Explore</span>
        </Link>

        {/* 3. Sell (Center Action) */}
        <Link
          href="/seller/listings/new"
          className="flex flex-col items-center justify-center h-full group"
        >
          <div className="w-8 h-8 rounded-sm bg-[#1F4D3A] text-white flex items-center justify-center shadow-xs group-active:scale-95 transition-transform">
            <Plus className="w-4 h-4 text-[#C8553D]" />
          </div>
          <span className="text-[9px] mt-0.5 font-bold uppercase tracking-wider text-[#1F4D3A]">Sell</span>
        </Link>

        {/* 4. Orders */}
        <Link
          href={currentRole === 'seller' ? '/seller/orders' : '/account'}
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            isOrders ? 'text-[#1F4D3A] font-bold' : 'text-[#777777]'
          }`}
        >
          <Package className="w-4 h-4" />
          <span className="text-[9px] mt-1 uppercase tracking-wider">{currentRole === 'seller' ? 'Shipments' : 'Orders'}</span>
        </Link>

        {/* 5. Role Portal */}
        <Link
          href={
            currentRole === 'admin'
              ? '/admin'
              : currentRole === 'seller'
              ? '/seller/dashboard'
              : '/account'
          }
          className={`flex flex-col items-center justify-center h-full transition-colors ${
            isDashboard ? 'text-[#1F4D3A] font-bold' : 'text-[#777777]'
          }`}
        >
          <User className="w-4 h-4" />
          <span className="text-[9px] mt-1 uppercase tracking-wider">
            {currentRole === 'admin' ? 'Admin' : currentRole === 'seller' ? 'Studio' : 'Account'}
          </span>
        </Link>
      </div>
    </nav>
  );
};
