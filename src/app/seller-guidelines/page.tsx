import React from 'react';
import Link from 'next/link';
import { Camera, Video, Sun, Ban, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Seller Raw Media Guidelines | Punarwear',
  description: 'Strict raw daylight photo and video checklist for listing pre-owned garments on Punarwear.',
};

export default function SellerGuidelinesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-widest text-forest bg-forest-light px-3.5 py-1.5 rounded-full">
          Quality Control
        </span>
        <h1 className="font-serif-brand text-4xl font-bold text-charcoal">
          Seller Raw Media Guidelines
        </h1>
        <p className="text-sm text-charcoal-muted leading-relaxed">
          Punarwear listings must pass our strict review before going live. Follow these mandatory photo and video standards to ensure immediate approval.
        </p>
      </div>

      <div className="bg-[#FAF7F2] border-2 border-forest/30 rounded-3xl p-6 sm:p-8 space-y-6">
        <h2 className="font-serif-brand text-2xl font-bold text-forest">
          The 5 Mandatory Raw Media Uploads
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-white p-4 rounded-xl border border-warm space-y-1.5">
            <strong className="text-charcoal block text-sm font-semibold">1. Front Photo</strong>
            <p className="text-charcoal-muted">Full garment laid flat on a clean surface or hanging neatly on a hanger. No folded portions.</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-warm space-y-1.5">
            <strong className="text-charcoal block text-sm font-semibold">2. Back Photo</strong>
            <p className="text-charcoal-muted">Full view of back panels, zippers, back seams, and reverse hemlines.</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-warm space-y-1.5">
            <strong className="text-charcoal block text-sm font-semibold">3. Brand & Size Tag Close-up</strong>
            <p className="text-charcoal-muted">In-focus close-up showing brand name, size tag, and fabric care instructions if present.</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-warm space-y-1.5">
            <strong className="text-charcoal block text-sm font-semibold">4. Flaw or &ldquo;No Flaws&rdquo; Close-up</strong>
            <p className="text-charcoal-muted">Honest close-up of any loose threads, pilling, or discoloration. If pristine, include a close-up proof of collar/cuff cleanliness.</p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-forest/40 md:col-span-2 space-y-1.5 bg-forest-light/30">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-forest" />
              <strong className="text-forest block text-sm font-semibold">5. Mandatory Natural Daylight Video (10-30 Seconds)</strong>
            </div>
            <p className="text-charcoal-muted">
              Hold or rotate the garment under indirect natural sunlight. Show the true color drape, fabric weight, and reverse side. Unedited audio and natural video only.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-warm space-y-3">
          <h3 className="font-bold text-base text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Approved Practices</span>
          </h3>
          <ul className="text-xs text-charcoal-muted space-y-2 list-disc list-inside">
            <li>Shoot during morning or afternoon daylight near a window</li>
            <li>Use plain neutral background (white wall, wooden floor, plain sheet)</li>
            <li>Show authentic condition honestly to guarantee zero returns</li>
            <li>Freshly ironed and neatly presented garments sell 3x faster</li>
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-warm space-y-3">
          <h3 className="font-bold text-base text-rose-800 flex items-center gap-2">
            <Ban className="w-5 h-5 text-rose-600" />
            <span>Strictly Prohibited</span>
          </h3>
          <ul className="text-xs text-charcoal-muted space-y-2 list-disc list-inside">
            <li><strong>NO stock photos</strong> downloaded from Zara, Myntra, or brand websites</li>
            <li><strong>NO filters</strong>, presets, or beauty skin softening effects</li>
            <li><strong>NO contact info</strong>, phone numbers, or Instagram handles</li>
            <li><strong>NO flash photography</strong> that distorts genuine fabric textures</li>
          </ul>
        </div>
      </div>

      <div className="text-center pt-4">
        <Link
          href="/seller/listings/new"
          className="inline-flex items-center gap-2 bg-forest hover:bg-forest-hover text-white text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-sm"
        >
          <span>Ready to List an Item</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

