'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckSquare, Users, Package, RotateCcw, CreditCard, Sliders } from 'lucide-react';
import { useStore } from '@/lib/store';

export const AdminNav: React.FC = () => {
  const pathname = usePathname();
  const { listings, returns, orders } = useStore();

  const pendingListings = listings.filter((l) => l.status === 'pending').length;
  const pendingReturns = returns.filter((r) => r.status === 'pending').length;
  const eligiblePayouts = orders.filter((o) => o.status === 'payout_eligible').length;

  const links = [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/admin/listings', label: 'Review Queue', icon: CheckSquare, badge: pendingListings },
    { href: '/admin/sellers', label: 'Sellers & Warnings', icon: Users },
    { href: '/admin/orders', label: 'Orders & Shipping', icon: Package },
    { href: '/admin/returns', label: 'Returns Comparison', icon: RotateCcw, badge: pendingReturns },
    { href: '/admin/payouts', label: 'Payouts', icon: CreditCard, badge: eligiblePayouts },
    { href: '/admin/settings', label: 'Fee Settings', icon: Sliders },
  ];

  return (
    <nav className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3 border-b border-warm/80 text-[11px] font-medium tracking-wider uppercase">
      {links.map((link) => {
        const Icon = link.icon;
        const isActive = pathname === link.href;

        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-sm transition-all whitespace-nowrap ${
              isActive
                ? 'bg-forest text-white font-semibold'
                : 'bg-white border border-warm/80 text-charcoal hover:border-forest/40'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{link.label}</span>
            {link.badge !== undefined && link.badge > 0 && (
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded-[2px] font-bold ${
                  isActive ? 'bg-terracotta text-white' : 'bg-terracotta/10 text-terracotta'
                }`}
              >
                {link.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
};

