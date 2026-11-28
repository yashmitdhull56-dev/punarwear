'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingBag, PlusCircle, ShieldCheck, Heart, User, Menu, X, Phone } from 'lucide-react';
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
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-warm transition-all">
      {/* Top micro banner */}
      <div className="bg-forest text-[#FAF7F2] text-xs py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2 font-medium">
        <ShieldCheck className="w-3.5 h-3.5 text-[#C8553D]" />
        <span>100% Anonymous & Secure Indian Resale Marketplace • 5-Day Buyer Protection Guarantee</span>
      </div>

      {/* Main navigation row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          
          {/* Brand Logo & Tagline */}
          <Link href="/" className="flex flex-col group flex-shrink-0">
            <span className="font-serif-brand text-2xl sm:text-3xl font-bold tracking-tight text-forest group-hover:text-forest-hover transition-colors">
              Punarwear
            </span>
            <span className="text-[10px] sm:text-xs text-charcoal-muted tracking-widest uppercase font-sans">
              Wear it again.
            </span>
          </Link>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md relative">
            <input
              type="text"
              placeholder="Search kurtas, jackets, sarees, brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-warm rounded-full py-2 pl-10 pr-4 text-sm text-charcoal placeholder-charcoal-muted focus:outline-none focus:border-forest focus:ring-1 focus:ring-forest transition-all"
            />
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>

          {/* Action Tools & Role Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Phone Login / OTP */}
            {userPhone ? (
              <div className="hidden sm:flex items-center gap-1.5 bg-forest-light text-forest px-3 py-1.5 rounded-full text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{userPhone}</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsAuthModalOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest bg-forest-light hover:bg-[#D5E5DE] px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-forest" />
                <span>Login with OTP</span>
              </button>
            )}

            {/* Sell CTA (Routes to seller onboarding or listing flow) */}
            <Link
              href="/seller/listings/new"
              className="hidden sm:inline-flex items-center gap-1.5 bg-forest hover:bg-forest-hover text-white text-xs sm:text-sm font-medium py-2 px-3.5 sm:px-4 rounded-full transition-all shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-terracotta" />
              <span>Sell Item</span>
            </Link>

            {/* Admin Quick Link if in Admin Mode */}
            {currentRole === 'admin' && (
              <Link
                href="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 bg-terracotta text-white text-xs sm:text-sm font-medium py-2 px-3 rounded-full"
              >
                <span>Admin Console</span>
              </Link>
            )}

            {/* Seller Dashboard Quick Link if in Seller Mode */}
            {currentRole === 'seller' && (
              <Link
                href="/seller/dashboard"
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#EBF3EF] text-forest border border-forest/30 text-xs sm:text-sm font-medium py-2 px-3.5 rounded-full"
              >
                <span>Seller Studio</span>
              </Link>
            )}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="p-2 text-charcoal-muted hover:text-charcoal hover:bg-white rounded-full transition-colors relative"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Account / Orders */}
            <Link
              href="/account"
              className="p-2 text-charcoal-muted hover:text-charcoal hover:bg-white rounded-full transition-colors relative"
              title="My Account & Orders"
            >
              <User className="w-5 h-5" />
              {activeOrdersCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-terracotta rounded-full" />
              )}
            </Link>

            {/* Role Switcher */}
            <div className="hidden lg:block">
              <RoleSwitcher />
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-charcoal hover:bg-white rounded-lg"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search pre-owned fashion..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-warm rounded-full py-2 pl-9 pr-3 text-sm text-charcoal placeholder-charcoal-muted focus:outline-none focus:border-forest"
            />
            <Search className="w-4 h-4 text-charcoal-muted absolute left-3 top-1/2 -translate-y-1/2" />
          </form>
        </div>

        {/* Category Navigation Bar */}
        <nav className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2 border-t border-warm/60 text-xs sm:text-sm font-medium text-charcoal-muted">
          <Link href="/browse" className="hover:text-forest transition-colors whitespace-nowrap">
            All Items
          </Link>
          <Link href="/browse?category=Ethnic" className="hover:text-forest transition-colors whitespace-nowrap">
            Ethnic & Sarees
          </Link>
          <Link href="/browse?category=Women" className="hover:text-forest transition-colors whitespace-nowrap">
            Women
          </Link>
          <Link href="/browse?category=Men" className="hover:text-forest transition-colors whitespace-nowrap">
            Men
          </Link>
          <Link href="/browse?category=Vintage" className="hover:text-forest transition-colors whitespace-nowrap">
            Vintage Curations
          </Link>
          <Link href="/browse?category=Kids" className="hover:text-forest transition-colors whitespace-nowrap">
            Kids
          </Link>
          <Link
            href="/browse?priceMax=500"
            className="text-terracotta hover:text-terracotta-hover font-semibold transition-colors whitespace-nowrap flex items-center gap-1"
          >
            <span>Under ₹500</span>
          </Link>
          <Link href="/how-it-works" className="hover:text-forest transition-colors whitespace-nowrap ml-auto hidden sm:block">
            How It Works
          </Link>
        </nav>
      </div>

      {/* Mobile drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-warm p-4 space-y-3">
          <div className="pb-2 border-b border-warm">
            <p className="text-xs text-charcoal-muted mb-2 font-medium">Switch View / Persona:</p>
            <RoleSwitcher />
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <Link
              href="/seller/listings/new"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2 bg-forest text-white rounded-lg font-medium justify-center"
            >
              <PlusCircle className="w-4 h-4 text-terracotta" />
              <span>Sell Pre-owned</span>
            </Link>
            <Link
              href="/seller/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2 bg-[#FAF7F2] border border-warm text-charcoal rounded-lg font-medium justify-center"
            >
              <span>Seller Studio</span>
            </Link>
          </div>
          <div className="pt-2 text-sm space-y-2 text-charcoal">
            {!userPhone && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAuthModalOpen(true);
                }}
                className="w-full text-left py-1 text-forest font-semibold flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Login with Indian Mobile OTP</span>
              </button>
            )}
            <Link href="/account" onClick={() => setMobileMenuOpen(false)} className="block py-1">
              My Orders & Return Requests
            </Link>
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-terracotta font-medium">
              Admin Control Room
            </Link>
            <Link href="/seller-guidelines" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-charcoal-muted">
              Seller Raw Media Guidelines
            </Link>
            <Link href="/return-policy" onClick={() => setMobileMenuOpen(false)} className="block py-1 text-charcoal-muted">
              5-Day Return Policy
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
