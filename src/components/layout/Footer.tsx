'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, RotateCcw, Video, Truck, HeartHandshake } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF7F2] border-t border-warm pt-12 pb-24 sm:pb-12 text-charcoal">
      {/* Trust reassurance banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-white rounded-2xl border border-warm shadow-sm">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-full bg-forest-light text-forest">
              <Video className="w-5 h-5 text-forest" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Verified Raw Media</h4>
              <p className="text-xs text-charcoal-muted mt-0.5">Mandatory daylight video & 4+ unfiltered photos.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-full bg-terracotta-light text-terracotta">
              <RotateCcw className="w-5 h-5 text-terracotta" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">5-Day Return Window</h4>
              <p className="text-xs text-charcoal-muted mt-0.5">Full refund if item doesn&apos;t match listing description.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-full bg-forest-light text-forest">
              <ShieldCheck className="w-5 h-5 text-forest" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">100% Anonymous</h4>
              <p className="text-xs text-charcoal-muted mt-0.5">No contact exchange. Identity safely protected.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-full bg-cream text-charcoal">
              <Truck className="w-5 h-5 text-charcoal" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-charcoal">Doorstep Pickup</h4>
              <p className="text-xs text-charcoal-muted mt-0.5">Automated verified pickup and insured delivery.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-12 border-b border-warm">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif-brand text-2xl font-bold tracking-tight text-forest">
                Punarwear
              </span>
              <span className="block text-xs text-charcoal-muted tracking-widest uppercase">
                Wear it again.
              </span>
            </Link>
            <p className="text-sm text-charcoal-muted max-w-sm leading-relaxed">
              India&apos;s trusted resale marketplace for mindful wardrobes. Giving quality pre-loved fashion a dignified second life without classifieds friction or privacy risks.
            </p>
            <div className="flex items-center gap-2 text-xs text-forest font-medium bg-forest-light p-2.5 rounded-lg w-fit">
              <HeartHandshake className="w-4 h-4 text-terracotta" />
              <span>Zero Listing Fee • Fair Commission per Sale Only</span>
            </div>
          </div>

          {/* Marketplace Navigation */}
          <div>
            <h5 className="font-semibold text-sm text-charcoal mb-3">Shop Categories</h5>
            <ul className="space-y-2 text-sm text-charcoal-muted">
              <li><Link href="/browse?category=Ethnic" className="hover:text-forest">Ethnic Wear & Sarees</Link></li>
              <li><Link href="/browse?category=Women" className="hover:text-forest">Women&apos;s Collection</Link></li>
              <li><Link href="/browse?category=Men" className="hover:text-forest">Men&apos;s Wardrobe</Link></li>
              <li><Link href="/browse?category=Vintage" className="hover:text-forest">Vintage & Archival</Link></li>
              <li><Link href="/browse?category=Kids" className="hover:text-forest">Kids & Junior</Link></li>
              <li><Link href="/browse?priceMax=500" className="text-terracotta font-medium hover:underline">Under ₹500 Finds</Link></li>
            </ul>
          </div>

          {/* For Sellers */}
          <div>
            <h5 className="font-semibold text-sm text-charcoal mb-3">For Sellers</h5>
            <ul className="space-y-2 text-sm text-charcoal-muted">
              <li><Link href="/seller/listings/new" className="hover:text-forest">List an Item</Link></li>
              <li><Link href="/seller-guidelines" className="hover:text-forest">Raw Media Checklist</Link></li>
              <li><Link href="/seller/dashboard" className="hover:text-forest">Seller Studio</Link></li>
              <li><Link href="/seller/earnings" className="hover:text-forest">Payout Structure</Link></li>
              <li><Link href="/seller/onboarding" className="hover:text-forest">Shipping & Payout Setup</Link></li>
            </ul>
          </div>

          {/* Trust & Legal */}
          <div>
            <h5 className="font-semibold text-sm text-charcoal mb-3">Trust & Policies</h5>
            <ul className="space-y-2 text-sm text-charcoal-muted">
              <li><Link href="/how-it-works" className="hover:text-forest">How Punarwear Works</Link></li>
              <li><Link href="/return-policy" className="hover:text-forest">5-Day Return Guarantee</Link></li>
              <li><Link href="/about" className="hover:text-forest">Our Philosophy</Link></li>
              <li><Link href="/terms" className="hover:text-forest">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-forest">Privacy & Anonymity</Link></li>
              <li><Link href="/contact" className="hover:text-forest">Contact & Support</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-charcoal-muted gap-4">
          <p>© 2026 Punarwear Technologies Pvt. Ltd. Made with respect for Indian textiles and sustainable craft.</p>
          <div className="flex items-center gap-4">
            <span>Razorpay Secured</span>
            <span>•</span>
            <span>Insured Courier Pickup</span>
            <span>•</span>
            <span>All India Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
