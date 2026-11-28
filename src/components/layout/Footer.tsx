'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, RotateCcw, Video, Truck, HeartHandshake } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-warm/80 pt-16 pb-28 sm:pb-16 text-charcoal">
      {/* Editorial Trust reassurance banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-12 border-b border-warm/80">
          <div className="space-y-2">
            <span className="font-mono text-xs text-charcoal/40 font-medium">01</span>
            <h4 className="font-serif-brand text-base text-charcoal font-medium">Daylight Verification</h4>
            <p className="text-xs text-charcoal/60 leading-relaxed font-light">
              Mandatory daylight video and 4+ unedited photos required for every garment prior to listing approval.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-charcoal/40 font-medium">02</span>
            <h4 className="font-serif-brand text-base text-charcoal font-medium">5-Day Escrow Guarantee</h4>
            <p className="text-xs text-charcoal/60 leading-relaxed font-light">
              Buyer payment is held in escrow until 5 days after verified doorstep delivery, backed by unboxing video protection.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-charcoal/40 font-medium">03</span>
            <h4 className="font-serif-brand text-base text-charcoal font-medium">Complete Confidentiality</h4>
            <p className="text-xs text-charcoal/60 leading-relaxed font-light">
              Zero contact exchange. Seller phone, name, and address are strictly anonymized and never shared with buyers.
            </p>
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs text-charcoal/40 font-medium">04</span>
            <h4 className="font-serif-brand text-base text-charcoal font-medium">Doorstep Courier Pickup</h4>
            <p className="text-xs text-charcoal/60 leading-relaxed font-light">
              Automated prepaid courier pickup arranged directly from the seller&apos;s home across 26,000+ Indian pincodes.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-16 border-b border-warm/80">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif-brand text-2xl font-normal tracking-tight text-forest">
                Punarwear
              </span>
              <span className="block text-[10px] text-charcoal/60 tracking-[0.25em] uppercase font-light mt-0.5">
                Wear it again.
              </span>
            </Link>
            <p className="text-xs text-charcoal/70 max-w-sm leading-relaxed font-light">
              India&apos;s trusted resale marketplace for mindful wardrobes. Giving quality pre-loved fashion a dignified second life with transparent escrow and zero classifieds friction.
            </p>
            <div className="pt-2 text-[11px] text-forest/90 font-medium tracking-wider uppercase">
              Transparent Commission • ₹5 / ₹20 / ₹50 Tiers
            </div>
          </div>

          {/* Marketplace Navigation */}
          <div>
            <h5 className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/70 mb-4">Department</h5>
            <ul className="space-y-2.5 text-xs text-charcoal/70 font-light">
              <li><Link href="/browse?category=Ethnic" className="hover:text-forest transition-colors">Ethnic Wear & Sarees</Link></li>
              <li><Link href="/browse?category=Women" className="hover:text-forest transition-colors">Women&apos;s Collection</Link></li>
              <li><Link href="/browse?category=Men" className="hover:text-forest transition-colors">Men&apos;s Wardrobe</Link></li>
              <li><Link href="/browse?category=Vintage" className="hover:text-forest transition-colors">Vintage & Archival</Link></li>
              <li><Link href="/browse?category=Kids" className="hover:text-forest transition-colors">Kids & Junior</Link></li>
              <li><Link href="/browse?priceMax=500" className="text-terracotta font-medium hover:underline">Under ₹500 Finds</Link></li>
            </ul>
          </div>

          {/* For Sellers */}
          <div>
            <h5 className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/70 mb-4">Seller Studio</h5>
            <ul className="space-y-2.5 text-xs text-charcoal/70 font-light">
              <li><Link href="/seller/listings/new" className="hover:text-forest transition-colors">List a Garment</Link></li>
              <li><Link href="/seller-guidelines" className="hover:text-forest transition-colors">Daylight Standards</Link></li>
              <li><Link href="/seller/dashboard" className="hover:text-forest transition-colors">Orders & Escrow</Link></li>
              <li><Link href="/seller/onboarding" className="hover:text-forest transition-colors">Pickup & Payout Setup</Link></li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h5 className="text-[11px] font-semibold uppercase tracking-widest text-charcoal/70 mb-4">Trust & Policies</h5>
            <ul className="space-y-2.5 text-xs text-charcoal/70 font-light">
              <li><Link href="/how-it-works" className="hover:text-forest transition-colors">How Punarwear Works</Link></li>
              <li><Link href="/return-policy" className="hover:text-forest transition-colors">5-Day Return Guarantee</Link></li>
              <li><Link href="/terms" className="hover:text-forest transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-forest transition-colors">Privacy & Anonymity</Link></li>
              <li><Link href="/contact" className="hover:text-forest transition-colors">Concierge Support</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-charcoal/50 gap-4 font-light">
          <p>© 2026 Punarwear Technologies Pvt. Ltd. Dedicated to sustainable circular fashion in India.</p>
          <div className="flex items-center gap-4 text-[10px] tracking-wider uppercase font-medium">
            <span>Razorpay Live Escrow</span>
            <span>•</span>
            <span>Insured Courier Logistics</span>
            <span>•</span>
            <span>26,000+ Pincodes</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
