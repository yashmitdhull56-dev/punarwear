'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import {
  ItemCategory,
  ItemCondition,
  ItemSize,
  ItemGenderFit,
  ItemAge,
  RawMediaChecklist,
} from '@/types';
import { SellerRulesBanner } from '@/components/listing/SellerRulesBanner';
import { MediaChecklist } from '@/components/listing/MediaChecklist';
import { ContactInfoSanitizerWarning } from '@/components/listing/ContactInfoSanitizerWarning';
import { Button } from '@/components/ui/Button';
import { validateNoContactInfo } from '@/lib/sanitize';
import { calculateCommission } from '@/lib/commission';
import { ArrowLeft, Check, ShieldCheck, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function NewListingPage() {
  const router = useRouter();
  const { addListing, settings, sellers, currentUserId } = useStore();
  const currentSeller = sellers[0];

  // Listing Fields State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Ethnic');
  const [subcategory, setSubcategory] = useState('');
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState<ItemSize>('M');
  const [genderFit, setGenderFit] = useState<ItemGenderFit>('Women');
  const [colour, setColour] = useState('');
  const [material, setMaterial] = useState('');
  const [condition, setCondition] = useState<ItemCondition>('Like new');
  const [ageOfItem, setAgeOfItem] = useState<ItemAge>('Under 6 months');
  const [price, setPrice] = useState<number>(settings.minListingPrice || 100);
  const [originalPrice, setOriginalPrice] = useState<number>(0);

  // Mandatory Raw Media Checklist State
  const [media, setMedia] = useState<RawMediaChecklist>({
    frontPhoto: '',
    backPhoto: '',
    brandTagPhoto: '',
    flawOrProofPhoto: '',
    naturalLightVideo: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check contact info
  const contactCheck = validateNoContactInfo(`${title} ${description}`);

  // Commission preview calculation
  const commission = calculateCommission(price, settings);
  const shippingDeduction = currentSeller?.shippingPreference === 'seller' ? settings.flatShippingFee : 0;
  const estimatedPayout = Math.max(0, price - commission - shippingDeduction);

  // Mandatory media validation: all 5 must be present
  const isMediaComplete =
    Boolean(media.frontPhoto) &&
    Boolean(media.backPhoto) &&
    Boolean(media.brandTagPhoto) &&
    Boolean(media.flawOrProofPhoto) &&
    Boolean(media.naturalLightVideo);

  const canSubmit =
    title.trim().length >= 5 &&
    description.trim().length >= 10 &&
    price >= settings.minListingPrice &&
    !contactCheck.hasContactInfo &&
    isMediaComplete;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canSubmit) {
      alert('Please complete all mandatory fields, upload all 5 required raw media files, and ensure no contact info is present.');
      return;
    }

    setIsSubmitting(true);

    try {
      await addListing({
        sellerId: currentSeller?.id || `seller_${currentUserId}`,
        title: title.trim(),
        description: description.trim(),
        category,
        subcategory: subcategory.trim() || 'General',
        brand: brand.trim() || undefined,
        size,
        genderFit,
        colour: colour.trim() || 'Assorted',
        material: material.trim() || 'Fabric',
        condition,
        ageOfItem,
        price,
        originalPrice: originalPrice > 0 ? originalPrice : undefined,
        status: 'pending',
        media,
        shippingPaidBy: currentSeller?.shippingPreference || 'buyer',
      });

      alert('Listing submitted! It is now pending admin review to verify raw daylight media.');
      router.push('/seller/listings');
    } catch (err: any) {
      console.error('Failed to submit listing:', err);
      alert(err?.message || 'Error submitting listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      {/* Navigation Breadcrumb */}
      <Link
        href="/seller/listings"
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#666666] hover:text-[#1F4D3A] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Listings</span>
      </Link>

      {/* Header */}
      <div className="space-y-1.5 pb-4 border-b border-[#E6E1D8]">
        <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-[#C8553D]">
          Seller Studio
        </span>
        <h1 className="font-serif-brand text-3xl sm:text-4xl font-bold text-[#222222]">
          List a Pre-owned Garment
        </h1>
        <p className="text-xs sm:text-sm text-[#666666] leading-relaxed max-w-xl">
          Complete the garment profile and upload 5 mandatory raw daylight media files. Your identity is 100% confidential.
        </p>
      </div>

      {/* Rules Notice */}
      <SellerRulesBanner />

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Item Details */}
        <div className="bg-white border border-[#E0DCD3] p-5 sm:p-7 space-y-6">
          <div className="pb-3 border-b border-[#E6E1D8]">
            <h2 className="font-serif-brand text-lg font-bold text-[#222222]">
              1. Garment Specifications
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">
                Title *
              </label>
              <input
                type="text"
                required
                maxLength={90}
                placeholder="e.g. Raw Silk Banarasi Saree with Zari Border"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-3 text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              />
              <span className="text-[10px] text-[#888888] mt-1 block">
                Include brand, garment type, and key characteristic. Minimum 5 characters.
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#555555] mb-1.5">
                Description & Garment Story *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe fit, fabric weave, authentic wear, care, and any minor flaws honestly..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-3 text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              />
            </div>

            {/* Sanitizer alert */}
            <ContactInfoSanitizerWarning title={title} description={description} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              >
                <option value="Ethnic">Ethnic / Traditional</option>
                <option value="Women">Women Western</option>
                <option value="Men">Men Western</option>
                <option value="Vintage">Vintage / Collectible</option>
                <option value="Kids">Kids</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Subcategory *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Sarees, Kurtas, Jackets"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Brand (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Fabindia, Zara, Raw Mango"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Size *
              </label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ItemSize)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              >
                <option value="XS">XS</option>
                <option value="S">S</option>
                <option value="M">M</option>
                <option value="L">L</option>
                <option value="XL">XL</option>
                <option value="XXL">XXL</option>
                <option value="Free Size">Free Size</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Gender / Fit *
              </label>
              <select
                value={genderFit}
                onChange={(e) => setGenderFit(e.target.value as ItemGenderFit)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              >
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Unisex">Unisex</option>
                <option value="Girls">Girls</option>
                <option value="Boys">Boys</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Colour *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Crimson Red, Emerald Green"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Material / Weave *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 100% Khadi Cotton, Chanderi Silk"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Condition *
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ItemCondition)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              >
                <option value="New with tags">New with tags</option>
                <option value="Like new">Like new (Barely worn, no flaws)</option>
                <option value="Good">Good (Gentle wear, flaws noted)</option>
                <option value="Fair">Fair (Noticeable patina/wear)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1">
                Age of Item *
              </label>
              <select
                value={ageOfItem}
                onChange={(e) => setAgeOfItem(e.target.value as ItemAge)}
                className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm p-2.5 text-xs sm:text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A]"
              >
                <option value="Under 6 months">Under 6 months</option>
                <option value="6-12 months">6 to 12 months</option>
                <option value="1-2 years">1 to 2 years</option>
                <option value="2+ years">2+ years</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Media Matrix */}
        <MediaChecklist media={media} onChange={setMedia} />

        {/* Section 3: Pricing & Payout Calculator */}
        <div className="bg-white border border-[#E0DCD3] p-5 sm:p-7 space-y-5">
          <div className="pb-3 border-b border-[#E6E1D8]">
            <h2 className="font-serif-brand text-lg font-bold text-[#222222]">
              3. Pricing & Your Guaranteed Payout
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1.5">
                Selling Price (₹) * (Min ₹{settings.minListingPrice})
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[#888888] font-bold">₹</span>
                <input
                  type="number"
                  required
                  min={settings.minListingPrice}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm py-3 pl-8 pr-3 text-lg font-bold text-[#1F4D3A] focus:bg-white focus:outline-none focus:border-[#1F4D3A] font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#666666] mb-1.5">
                Original Retail MRP (Optional)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-[#888888]">₹</span>
                <input
                  type="number"
                  min={0}
                  placeholder="e.g. 2999"
                  value={originalPrice || ''}
                  onChange={(e) => setOriginalPrice(Number(e.target.value))}
                  className="w-full bg-[#FAF7F2] border border-[#D9D4CB] rounded-sm py-3 pl-8 pr-3 text-sm text-[#222222] focus:bg-white focus:outline-none focus:border-[#1F4D3A] font-mono"
                />
              </div>
            </div>
          </div>

          {/* Mathematical Payout Breakdown */}
          <div className="bg-[#FAF7F2] border border-[#E0DCD3] p-5 space-y-2.5 text-xs">
            <div className="flex justify-between items-center text-[#666666]">
              <span>Listing Price</span>
              <span className="font-mono text-[#222222] font-semibold">₹{price}</span>
            </div>
            <div className="flex justify-between items-center text-[#666666]">
              <span>Punarwear Platform Commission</span>
              <span className="font-mono text-[#C8553D] font-semibold">- ₹{commission}</span>
            </div>
            {shippingDeduction > 0 && (
              <div className="flex justify-between items-center text-[#666666]">
                <span>Shipping Deduction (You selected &ldquo;I pay&rdquo;)</span>
                <span className="font-mono text-[#C8553D] font-semibold">- ₹{shippingDeduction}</span>
              </div>
            )}
            <div className="pt-3 border-t border-[#D9D4CB] flex justify-between items-center text-sm font-bold text-[#1F4D3A]">
              <span>Your Net Payout (Direct to UPI / Bank)</span>
              <span className="font-mono text-lg font-bold">₹{estimatedPayout.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[11px] text-[#777777] pt-1">
              Funds are automatically transferred 5 days after physical courier delivery.
            </p>
          </div>
        </div>

        {/* Form Submission Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#777777]">
            {!isMediaComplete && (
              <span className="text-[#C8553D] flex items-center gap-1 font-medium">
                <AlertCircle className="w-3.5 h-3.5" />
                Upload all 4 photos and 1 daylight video to activate submission.
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              href="/seller/listings"
              className="text-center px-5 h-11 flex items-center justify-center border border-[#D9D4CB] text-xs font-semibold uppercase tracking-wider text-[#222222] hover:bg-white"
            >
              Cancel
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={!canSubmit || isSubmitting}
              isLoading={isSubmitting}
              className="w-full sm:w-auto"
            >
              Submit for Daylight Review
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
