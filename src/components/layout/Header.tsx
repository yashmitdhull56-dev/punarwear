'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Plus, Heart, Menu, X, LogOut, ShieldCheck, Store } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { isAdminEmail } from '@/lib/auth-helpers';

export const Header: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isSeller, setIsSeller] = useState(false);

  useEffect(() => {
    const syncLocal = () => {
      if (typeof window !== 'undefined') {
        setUserEmail(localStorage.getItem('punarwear_user_email'));
        setIsSeller(localStorage.getItem('punarwear_is_seller') === 'true');
      }
    };
    syncLocal();

    if (isSupabaseConfigured()) {
      supabase.auth.getSession().then(({ data }) => {
        if (data.session?.user) {
          const email = data.session.user.email || '';
          const sellerMeta = Boolean(data.session.user.user_metadata?.is_seller);
          setUserEmail(email);
          setIsSeller(sellerMeta || localStorage.getItem('punarwear_is_seller') === 'true');
          localStorage.setItem('punarwear_user_email', email);
        }
      });

      const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          const email = session.user.email || '';
          const sellerMeta = Boolean(session.user.user_metadata?.is_seller);
          setUserEmail(email);
          setIsSeller(sellerMeta || localStorage.getItem('punarwear_is_seller') === 'true');
        } else {
          setUserEmail(null);
          setIsSeller(false);
        }
      });

      return () => { listener.subscription.unsubscribe(); };
    }
  }, []);

  const isAdmin = isAdminEmail(userEmail);

  const handleSignOut = async () => {
    if (isSupabaseConfigured()) await supabase.auth.signOut();
    localStorage.removeItem('punarwear_user_email');
    localStorage.removeItem('punarwear_is_seller');
    window.location.href = '/';
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(searchQuery.trim() ? `/browse?q=${encodeURIComponent(searchQuery.trim())}` : '/browse');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/96 backdrop-blur-md border-b border-[#E6E1D8]">
      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-6">

          {/* Brand */}
          <Link href="/" className="flex flex-col flex-shrink-0 group">
            <span className="font-serif-brand text-2xl sm:text-[1.6rem] font-bold tracking-tight text-[#1F4D3A] group-hover:text-[#163B2C] transition-colors leading-none">
              Punarwear
            </span>
            <span className="text-[9px] text-[#888888] tracking-[0.25em] uppercase font-sans mt-0.5">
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
              className="w-full bg-white border border-[#E0DCD3] rounded-sm py-2 pl-9 pr-4 text-xs text-[#222222] placeholder-[#AAAAAA] focus:outline-none focus:border-[#1F4D3A] transition-all"
            />
          </form>

          {/* Right Actions (No Account icon here — Account lives in bottom nav) */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Sell button — only for sellers */}
            {isSeller && (
              <Link
                href="/seller/listings/new"
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#1F4D3A] hover:bg-[#163B2C] text-white text-[11px] font-semibold uppercase tracking-wider px-4 h-9 rounded-sm transition-colors"
              >
                <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
                <span>Sell</span>
              </Link>
            )}

            {/* Admin link — strictly for yashmitdhull01@gmail.com */}
            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 bg-[#C8553D] hover:bg-[#B24731] text-white text-[11px] font-semibold uppercase tracking-wider px-3.5 h-9 rounded-sm transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin</span>
              </Link>
            )}

            {/* Wishlist */}
            <Link href="/wishlist" className="p-2 text-[#555555] hover:text-[#1F4D3A] transition-colors" title="Wishlist">
              <Heart className="w-5 h-5" />
            </Link>

            {/* Signed-in email + sign out */}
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

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#222222]"
              aria-label="Menu"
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

        {/* Clean Category Nav */}
        <nav className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2.5 border-t border-[#E6E1D8]/60 text-[11px] font-semibold tracking-widest uppercase text-[#666666]">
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
        </nav>
      </div>

      {/* Clean Brand Mobile Drawer (Only essential items) */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E6E1D8] px-5 py-6 space-y-5 animate-fade-in">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#999999] font-semibold mb-2">Shop</p>
            {[
              { label: 'All Curations', href: '/browse' },
              { label: 'Ethnic & Sarees', href: '/browse?category=Ethnic' },
              { label: 'Women', href: '/browse?category=Women' },
              { label: 'Men', href: '/browse?category=Men' },
              { label: 'Vintage', href: '/browse?category=Vintage' },
              { label: 'Under ₹500', href: '/browse?priceMax=500' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-serif-brand text-[#222222] border-b border-[#F5F2EC]"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {isSeller && (
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <Link
                href="/seller/listings/new"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 p-3 bg-[#1F4D3A] text-white text-xs font-semibold rounded-sm uppercase tracking-wider"
              >
                <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
                <span>List Item</span>
              </Link>
              <Link
                href="/seller/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-1.5 p-3 bg-[#FAF7F2] border border-[#E0DCD3] text-[#222222] text-xs font-semibold rounded-sm uppercase tracking-wider"
              >
                <Store className="w-3.5 h-3.5 text-[#1F4D3A]" />
                <span>Studio</span>
              </Link>
            </div>
          )}

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 p-3 bg-[#C8553D] text-white text-xs font-semibold rounded-sm uppercase tracking-wider"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Panel</span>
            </Link>
          )}

          {userEmail && (
            <div className="flex items-center justify-between pt-3 border-t border-[#E6E1D8] text-xs">
              <span className="text-[#666666] truncate">{userEmail}</span>
              <button
                onClick={() => { handleSignOut(); setMobileMenuOpen(false); }}
                className="text-[#C8553D] font-semibold uppercase tracking-wider text-[11px]"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
