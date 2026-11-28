'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingBag, Plus, ShieldCheck, Heart, User, Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { RoleSwitcher } from './RoleSwitcher';
import { useStore } from '@/lib/store';
import { PhoneAuthModal } from '@/components/auth/PhoneAuthModal';

export const Header: React.FC = () => {
  const router = useRouter();
  const { currentRole, orders } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [userPhone, setUserPhone] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('punarwear_user_phone');
      if (saved) setUserPhone(saved);
    }
  }, []);

  const activeOrdersCount = orders.filter(
    (o) => o.status !== 'delivered' && o.status !== 'paid_out' && o.status !== 'refunded'
  ).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/browse?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push('/browse');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E6E1D8]">
      {/* Top micro banner */}
      <div className="bg-[#1F4D3A] text-[#FAF7F2] text-[11px] py-1.5 px-4 text-center tracking-widest uppercase font-medium flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C8553D]" />
        <span>India&apos;s Verified Resale Platform • Daylight Video Verification • 5-Day Buyer Escrow</span>
      </div>

      {/* Main navigation row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-6">
          
          {/* Brand Identity */}
          <Link href="/" className="flex flex-col flex-shrink-0 group">
            <span className="font-serif-brand text-2xl sm:text-3xl font-bold tracking-tight text-[#1F4D3A] group-hover:text-[#163B2C] transition-colors">
              Punarwear
            </span>
            <span className="text-[9px] sm:text-[10px] text-[#777777] tracking-[0.25em] uppercase font-sans -mt-0.5">
              Wear it again.
            </span>
          </Link>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search designer, kurtas, jackets, fabrics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E0DCD3] rounded-sm py-2 pl-9 pr-4 text-xs sm:text-sm text-[#222222] placeholder-[#888888] focus:outline-none focus:border-[#1F4D3A] focus:ring-1 focus:ring-[#1F4D3A] transition-all"
            />
            <Search className="w-3.5 h-3.5 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          {/* Utilities & Role Switching */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mode Switcher */}
            <div className="hidden lg:block">
              <RoleSwitcher />
            </div>

            {/* Sell Action */}
            <Link
              href="/seller/listings/new"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#1F4D3A] hover:bg-[#163B2C] text-white text-xs font-semibold px-4 h-9 rounded-sm tracking-wider uppercase transition-colors"
            >
              <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
              <span>Sell Piece</span>
            </Link>

            {/* Seller Studio Direct Link if in Seller Mode */}
            {currentRole === 'seller' && (
              <Link
                href="/seller/dashboard"
                className="hidden sm:inline-flex items-center gap-1 border border-[#1F4D3A]/20 bg-[#EBF3EF] text-[#1F4D3A] text-xs font-semibold px-3 h-9 rounded-sm tracking-wider uppercase"
              >
                <span>Studio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {/* Admin Ops Direct Link if in Admin Mode */}
            {currentRole === 'admin' && (
              <Link
                href="/admin"
                className="hidden sm:inline-flex items-center gap-1 bg-[#C8553D] text-white text-xs font-semibold px-3 h-9 rounded-sm tracking-wider uppercase"
              >
                <span>Admin</span>
              </Link>
            )}

            {/* Authentication: Phone Login / Verified Badge */}
            {userPhone ? (
              <div className="hidden sm:flex items-center gap-1.5 border border-[#E0DCD3] bg-white text-[#222222] px-3 h-9 rounded-sm text-xs font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                <span>{userPhone}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4D3A] border border-[#1F4D3A]/30 hover:border-[#1F4D3A] bg-white px-3 h-9 rounded-sm tracking-wider uppercase transition-colors"
              >
                <Phone className="w-3 h-3 text-[#1F4D3A]" />
                <span>Sign In</span>
              </button>
            )}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-2 text-[#555555] hover:text-[#222222] transition-colors"
              title="Saved Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>

            {/* Account / Orders */}
            <Link
              href="/account"
              className="p-2 text-[#555555] hover:text-[#222222] transition-colors relative"
              title="Account & Orders"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
              {activeOrdersCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#C8553D] rounded-full" />
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#222222]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search pre-owned fashion..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#E0DCD3] rounded-sm py-2 pl-9 pr-3 text-xs text-[#222222] placeholder-[#888888] focus:outline-none focus:border-[#1F4D3A]"
            />
            <Search className="w-3.5 h-3.5 text-[#888888] absolute left-3 top-1/2 -translate-y-1/2" />
          </form>
        </div>

        {/* Category Navigation Bar */}
        <nav className="flex items-center gap-7 overflow-x-auto no-scrollbar py-2.5 border-t border-[#E6E1D8]/70 text-[11px] font-semibold tracking-widest uppercase text-[#555555]">
          <Link href="/browse" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
            All Curations
          </Link>
          <Link href="/browse?category=Ethnic" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
            Ethnic & Sarees
          </Link>
          <Link href="/browse?category=Women" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
            Women
          </Link>
          <Link href="/browse?category=Men" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
            Men
          </Link>
          <Link href="/browse?category=Vintage" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
            Vintage
          </Link>
          <Link href="/browse?category=Kids" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap">
            Kids
          </Link>
          <Link
            href="/browse?priceMax=500"
            className="text-[#C8553D] hover:text-[#AF442E] font-bold transition-colors whitespace-nowrap"
          >
            Under ₹500
          </Link>
          <Link href="/how-it-works" className="hover:text-[#1F4D3A] transition-colors whitespace-nowrap ml-auto hidden sm:block text-[#777777]">
            How It Works
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#E6E1D8] p-5 space-y-4">
          <div className="pb-3 border-b border-[#E6E1D8]">
            <p className="text-[10px] uppercase tracking-wider text-[#888888] mb-2 font-medium">Switch View Mode:</p>
            <RoleSwitcher />
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link
              href="/seller/listings/new"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 p-3 bg-[#1F4D3A] text-white font-semibold rounded-sm uppercase tracking-wider"
            >
              <Plus className="w-3.5 h-3.5 text-[#C8553D]" />
              <span>Sell Piece</span>
            </Link>
            <Link
              href="/seller/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center p-3 bg-[#FAF7F2] border border-[#E0DCD3] text-[#222222] font-semibold rounded-sm uppercase tracking-wider"
            >
              <span>Seller Studio</span>
            </Link>
          </div>
          <div className="pt-2 text-xs uppercase tracking-wider space-y-3 font-medium text-[#444444]">
            {!userPhone && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="w-full text-left py-1 text-[#1F4D3A] font-bold flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Sign In via Mobile OTP</span>
              </button>
            )}
            <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="block py-1">
              My Orders & Returns
            </Link>
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#C8553D] font-bold">
              Admin Control Room
            </Link>
            <Link href="/seller-guidelines" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#777777]">
              Daylight Media Rules
            </Link>
            <Link href="/return-policy" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-[#777777]">
              5-Day Return Guarantee
            </Link>
          </div>
        </div>
      )}

      {/* Phone OTP Modal */}
      <PhoneAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          if (typeof window !== 'undefined') {
            setUserPhone(localStorage.getItem('punarwear_user_phone'));
          }
        }}
      />
    </header>
  );
};
