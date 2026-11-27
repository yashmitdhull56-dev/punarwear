'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Compass, PlusCircle, Package, User } from 'lucide-react';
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-warm sm:hidden">
      <div className="grid grid-cols-5 h-16 items-center px-1">
        
        {/* 1. Home */}
        <Link
          href="/"
          className={`flex flex-col items-center justify-center h-full touch-target transition-colors ${
            isHome ? 'text-forest font-semibold' : 'text-charcoal-muted'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px] mt-1">Home</span>
        </Link>

        {/* 2. Browse */}
        <Link
          href="/browse"
          className={`flex flex-col items-center justify-center h-full touch-target transition-colors ${
            isBrowse ? 'text-forest font-semibold' : 'text-charcoal-muted'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] mt-1">Explore</span>
        </Link>

        {/* 3. Sell (Prominent center CTA) */}
        <Link
          href="/seller/listings/new"
          className="flex flex-col items-center justify-center h-full touch-target group"
        >
          <div className="w-10 h-10 rounded-full bg-forest text-white flex items-center justify-center shadow-md group-active:scale-95 transition-transform">
            <PlusCircle className="w-6 h-6 text-terracotta" />
          </div>
          <span className="text-[10px] mt-0.5 font-medium text-forest">Sell</span>
        </Link>

        {/* 4. Orders / Tracking */}
        <Link
          href={currentRole === 'seller' ? '/seller/orders' : '/account'}
          className={`flex flex-col items-center justify-center h-full touch-target transition-colors ${
            isOrders ? 'text-forest font-semibold' : 'text-charcoal-muted'
          }`}
        >
          <Package className="w-5 h-5" />
          <span className="text-[10px] mt-1">{currentRole === 'seller' ? 'Shipments' : 'Orders'}</span>
        </Link>

        {/* 5. Role Studio / Profile */}
        <Link
          href={
            currentRole === 'admin'
              ? '/admin'
              : currentRole === 'seller'
              ? '/seller/dashboard'
              : '/account'
          }
          className={`flex flex-col items-center justify-center h-full touch-target transition-colors ${
            isDashboard ? 'text-forest font-semibold' : 'text-charcoal-muted'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-1">
            {currentRole === 'admin' ? 'Admin' : currentRole === 'seller' ? 'Studio' : 'You'}
          </span>
        </Link>
      </div>
    </nav>
  );
};

