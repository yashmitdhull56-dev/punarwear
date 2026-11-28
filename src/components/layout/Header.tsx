'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search, Plus, Heart, User, Menu, X, ArrowUpRight, LogOut
} from 'lucide-react';
import { RoleSwitcher } from './RoleSwitcher';
import { useStore } from '@/lib/store';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export const Header: React.FC = () => {
  const router = useRouter();
  const { currentRole, orders } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setUserEmail(localStorage.getItem('punarwear_user_email'));
    }

    if (isSupabaseConfigured()) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user?.email) {
          setUserEmail(data.session.user.email);
          localStorage.setItem('punarwear_user_email', data.session.user.email);
        }
      });

      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user?.email) {
          setUserEmail(session.user.email);
          localStorage.setItem('punarwear_user_email', session.user.email);
        } else {
          setUserEmail(null);
          localStorage.removeItem('punarwear_user_email');
        }
      });

      return () => { listener.subscription.unsubscribe(); };
    }
  }, []);

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) await supabase.auth.signOut();
    localStorage.removeItem('punarwear_user_email');
    setUserEmail(null);
    // Reload to trigger AuthGate
    window.location.href = '/';
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(searchQuery.trim() ? `/browse?q=${encodeURIComponent(searchQuery.trim())}` : '/browse');
  };

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'paid_out' && o.status !== 'refunded'
  ).length;

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/96 backdrop-blur-md border-b border-[#E6E1D8]">
      {/* Top micro banner */}
      <div className="bg-[#1F4D3A] text-[#FAF7F2] text-[10px] py-1.5 px-4 text-center tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-2">
        <span className="w-1 h-1 rounded-full bg-[#C8553D]" />
        <span>India's Verified Resale Platform · Daylight Video · 5-Day Escrow</span>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-6">

          {/* Brand */}
          <Link href="/" className="flex flex-col flex-shrink-0 group">
            <span className="font-serif-brand text-2xl sm:text-[1.6rem] font-bold tracking-tight text-[#1F4D3A] group-hover:text-[#163B2C] transition-colors leading-none">
              Punarwear
            </span>
            <span className="text-[9px] text-[#AAAAAA] tracking-[0.25em] uppercase font-sans mt-0.5">
              Wear it again.
            </span>
          </Link>

          {/* Desktop search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
            <Search className="w-3.5 h-3.5 text-[#AAAAAA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search sarees, kurtas, linen…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E0DCD3] rounded-sm py-2 pl-9 pr-4 text-xs text-[#222222] placeholder-[#AAAAAA] focus:outline-none focus:border-[#1F4D3A] focus:ring-1 focus:ring-[#1F4D3A]/20 transition-all"
            />
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Role switcher — desktop */}
            <div className="hidden lg:block">
              <RoleSwitcher />
            </div>

            {/* Sell button */}
            <Link
              href="/seller/listings/new"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#1F4D3A] hover:bg-[#163B2C] text-white text-[11px] font-semibold uppercase tracking-wider px-4 h-9 rounded-sm transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
              <span>Sell</span>
            </Link>

            {/* Seller Studio link */}
            {currentRole === 'seller' && (
              <Link
                href="/seller/dashboard"
                className="hidden sm:inline-flex items-center gap-1 border border-[#1F4D3A]/25 bg-[#EBF3EF] text-[#1F4D3A] text-[11px] font-semibold uppercase tracking-wider px-3 h-9 rounded-sm"
              >
                <span>Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {/* Admin link */}
            {currentRole === 'admin' && (
              <Link
                href="/admin"
                className="hidden sm:inline-flex items-center gap-1 bg-[#C8553D] text-white text-[11px] font-semibold uppercase tracking-wider px-3 h-9 rounded-sm"
              >
                <span>Admin</span>
              </Link>
            )}

            {/* User email / sign out */}
            {userEmail && (
              <div className="hidden sm:flex items-center gap-2 border border-[#E0DCD3] bg-white px-3 h-9 rounded-sm text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                <span className="max-w-[120px] truncate text-[#555555] font-light">{userEmail.split('@')[0]}</span>
                <button
                  onClick={handleSignOut}
                  className="text-[#AAAAAA] hover:text-[#C8553D] transition-colors"
                  title="Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Wishlist */}
            <Link href="/wishlist" className="p-2 text-[#777777] hover:text-[#222222] transition-colors" title="Wishlist">
              <Heart className="w-5 h-5" />
            </Link>

            {/* Account / Orders */}
            <Link href="/account" className="p-2 text-[#777777] hover:text-[#222222] transition-colors relative" title="Account & Orders">
              <User className="w-5 h-5" />
              {activeOrdersCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#C8553D] rounded-full" />
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#333333]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="w-3.5 h-3.5 text-[#AAAAAA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search pre-owned fashion…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E0DCD3] rounded-sm py-2 pl-9 pr-3 text-xs text-[#222222] placeholder-[#AAAAAA] focus:outline-none focus:border-[#1F4D3A]"
            />
          </form>
        </div>

        {/* Category nav */}
        <nav className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2.5 border-t border-[#E6E1D8]/60 text-[11px] font-semibold tracking-widest uppercase text-[#777777]">
          {[
            { label: 'All', href: '/browse' },
            { label: 'Ethnic & Sarees', href: '/browse?category=Ethnic' },
            { label: 'Women', href: '/browse?category=Women' },
            { label: 'Men', href: '/browse?category=Men' },
            { label: 'Vintage', href: '/browse?category=Vintage' },
            { label: 'Kids', href: '/browse?category=Kids' },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
              {l.label}
            </Link>
          ))}
          <Link
            href="/browse?priceMax=500"
            className="text-[#C8553D] font-bold hover:text-[#B24731] transition-colors whitespace-nowrap ml-auto"
          >
            Under ₹500
          </Link>
          <Link href="/how-it-works" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap text-[#AAAAAA] hidden sm:block">
            How It Works
          </Link>
        </nav>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E6E1D8] p-5 space-y-4">
          <div className="pb-3 border-b border-[#E6E1D8]">
            <p className="text-[10px] uppercase tracking-wider text-[#AAAAAA] mb-2 font-medium">Switch Mode</p>
            <RoleSwitcher />
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              href="/seller/listings/new"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 p-3 bg-[#1F4D3A] text-white font-semibold rounded-sm uppercase tracking-wider"
            >
              <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
              <span>Sell a Piece</span>
            </Link>
            <Link
              href="/seller/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center p-3 bg-[#FAF7F2] border border-[#E0DCD3] text-[#222222] font-semibold rounded-sm uppercase tracking-wider"
            >
              Seller Studio
            </Link>
          </div>

          <div className="text-xs uppercase tracking-wider space-y-3 font-medium text-[#444444]">
            {userEmail && (
              <div className="flex items-center justify-between py-1 border-b border-[#E6E1D8] pb-3">
                <span className="text-[#1F4D3A] text-[11px] font-normal lowercase truncate">{userEmail}</span>
                <button
                  onClick={() => { handleSignOut(); setMobileMenuOpen(false); }}
                  className="text-[#C8553D] text-[11px] font-semibold tracking-wider"
                >
                  Sign Out
                </button>
              </div>
            )}
            <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="block py-1">My Orders & Returns</Link>
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#C8553D] font-bold">Admin Control Room</Link>
            <Link href="/seller-guidelines" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#AAAAAA]">Daylight Media Rules</Link>
            <Link href="/return-policy" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#AAAAAA]">5-Day Return Guarantee</Link>
          </div>
        </div>
      )}
    </header>
  );
};
