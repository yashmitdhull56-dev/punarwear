import React from 'react';
import Link from 'next/link';
import { Sparkles, HeartHandshake, ShieldCheck, Video, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About Punarwear | Indian Resale Marketplace',
  description: 'Punarwear is an Indian resale marketplace for pre-owned clothes. Wear it again.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-forest bg-forest-light px-3.5 py-1.5 rounded-full">
          Our Philosophy
        </span>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-bold text-charcoal">
          Wear it again.
        </h1>
        <p className="text-base text-charcoal-muted leading-relaxed">
          Punarwear was founded with a singular conviction: Indian closets hold millions of exquisite handlooms, contemporary garments, and festive heirlooms that deserve to be worn, loved, and passed forward.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-warm p-8 sm:p-10 space-y-6 shadow-xs leading-relaxed text-sm text-charcoal">
        <h2 className="font-serif-brand text-2xl font-bold text-forest">The Problem with Traditional Classifieds</h2>
        <p>
          Reselling pre-owned clothes in India used to be plagued by low-ballers, awkward price haggling on chat, intrusive calls asking for private addresses, and zero assurance of garment condition. On the other end, buyers feared misleading stock photos, undisclosed stains, and zero return recourse.
        </p>
        <p>
          <strong>Punarwear solves this completely.</strong> By enforcing mandatory natural daylight raw media, 100% anonymous escrow transactions, automated doorstep logistics, and a 5-day return window, we create an experience as smooth, trustworthy, and elevated as buying brand new.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-warm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-forest-light text-forest flex items-center justify-center">
            <Video className="w-5 h-5 text-forest" />
          </div>
          <h3 className="font-bold text-base text-charcoal">Raw Media Truth</h3>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            Every garment must showcase raw, daylight video and 4 specific photos. Zero filters, zero surprises.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-warm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-terracotta-light text-terracotta flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-terracotta" />
          </div>
          <h3 className="font-bold text-base text-charcoal">Total Privacy</h3>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            Seller identity is never shared with buyers. Zero awkward phone numbers, chats, or profile stalking.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-warm space-y-2">
          <div className="w-10 h-10 rounded-xl bg-cream text-charcoal flex items-center justify-center">
            <HeartHandshake className="w-5 h-5 text-charcoal" />
          </div>
          <h3 className="font-bold text-base text-charcoal">Fair Circularity</h3>
          <p className="text-xs text-charcoal-muted leading-relaxed">
            No subscriptions or listing fees. We earn a small commission only when your garment finds a happy new home.
          </p>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          href="/browse"
          className="inline-flex items-center gap-2 bg-forest hover:bg-forest-hover text-white text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-sm"
        >
          <span>Explore Verified Pre-Loved Clothes</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

