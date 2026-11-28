'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, CheckSquare, Users, Package, RotateCcw, CreditCard, Sliders, ShieldAlert } from 'lucide-react';
import { useStore } from '@/lib/store';
import { isAdminEmail } from '@/lib/auth-helpers';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export const AdminNav: React.FC = () => {
  const pathname = usePathname();
  const { listings, returns, orders } = useStore();
  const [authorized, setAuthorized] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAdmin = async () => {
      let email = typeof window !== 'undefined' ? localStorage.getItem('punarwear_user_email') : null;
      if (isSupabaseConfigured()) {
        const { data } = await supabase.auth.getSession();
        if (data.session?.user?.email) {
          email = data.session.user.email;
        }
      }
      setAuthorized(isAdminEmail(email));
    };
    checkAdmin();
  }, []);

  if (authorized === false) {
    return (
      <div className="bg-white border border-[#FECACA] p-8 rounded-sm text-center space-y-4 my-6">
        <ShieldAlert className="w-8 h-8 text-[#C8553D] mx-auto" />
        <h2 className="font-serif-brand text-xl text-[#222222]">Access Restricted</h2>
        <p className="text-xs text-[#666666] max-w-sm mx-auto">
          This section is restricted to authorized Punarwear administrators only.
        </p>
        <Link
          href="/"
          className="inline-block bg-[#1F4D3A] text-white text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-sm"
        >
          Return Home
        </Link>
      </div>
    );
  }

  const pendingListings = listings.filter((l) => l.status === 'pending').length;
  const pendingReturns = returns.filter((r) => r.status === 'pending').length;
  const eligiblePayouts = orders.filter((o) => o.status === 'payout_eligible').length;

  const links = [
    { href: '/admin', label: 'Overview', icon: LayoutDashboard },
    { href: '/admin/listings', label: 'Review Queue', icon: CheckSquare, badge: pendingListings },
    { href: '/admin/sellers', label: 'Sellers', icon: Users },
    { href: '/admin/orders', label: 'Orders', icon: Package },
    { href: '/admin/returns', label: 'Returns', icon: RotateCcw, badge: pendingReturns },
    { href: '/admin/payouts', label: 'Payouts', icon: CreditCard, badge: eligiblePayouts },
    { href: '/admin/settings', label: 'Settings', icon: Sliders },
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
