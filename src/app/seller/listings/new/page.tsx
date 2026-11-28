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
import { Tag, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function NewListingPage() {
  const router = useRouter();
  const { addListing, settings, sellers, currentUserId } = useStore();
  const currentSeller = sellers[0];

  // Listing Fields State - Clean empty defaults for genuine listings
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

      alert('Listing submitted successfully! It is now pending admin review to verify raw daylight photos.');
      router.push('/seller/listings');
    } catch (err) {
      console.error('Failed to submit listing:', err);
      alert('Error submitting listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button */}
      <Link
        href="/seller/listings"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Wardrobe Listings</span>
      </Link>

      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs uppercase tracking-wider font-semibold text-terracotta bg-terracotta/10 px-3 py-1 rounded-full">
            Seller Studio
          </span>
          <span className="text-xs text-charcoal-muted font-medium">Quality Guaranteed Listing</span>
        </div>
        <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
          List a Pre-owned Garment
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1 leading-relaxed">
          Every submission is reviewed against our raw daylight media standard to guarantee buyer trust. 
          Your seller identity remains completely confidential.
        </p>
      </div>

      {/* Rules Notice */}
      <SellerRulesBanner />

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Section 1: Item Basic Details */}
        <div className="bg-white rounded-2xl border border-warm p-5 sm:p-6 space-y-5">
          <h2 className="font-semibold text-base text-charcoal pb-2 border-b border-warm">
            1. Garment Details
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                Listing Title *
              </label>
              <input
                type="text"
                required
                maxLength={90}
                placeholder="e.g. Fabindia Pure Khadi Cotton Short Kurta"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-3 text-sm text-charcoal placeholder-charcoal-light focus:outline-none focus:border-forest"
              />
              <p className="text-[11px] text-charcoal-muted mt-1">
                Include brand, garment type, and key characteristic. Min 5 characters.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal mb-1.5">
                Description & Garment Story *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe fit, fabric weave, condition, occasion worn, and any minor wear honestly..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-3 text-sm text-charcoal placeholder-charcoal-light focus:outline-none focus:border-forest"
              />
            </div>

            {/* Live contact info sanitizer warning */}
            <ContactInfoSanitizerWarning title={title} description={description} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              >
                <option value="Ethnic">Ethnic / Traditional</option>
                <option value="Women">Women Western</option>
                <option value="Men">Men Western</option>
                <option value="Vintage">Vintage / Collectible</option>
                <option value="Kids">Kids</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Subcategory *</label>
              <input
                type="text"
                required
                placeholder="e.g. Kurtas, Sarees, Blazers, Denim"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Brand (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Zara, Fabindia, Biba, H&M"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Size *</label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value as ItemSize)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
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
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Gender / Fit *</label>
              <select
                value={genderFit}
                onChange={(e) => setGenderFit(e.target.value as ItemGenderFit)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              >
                <option value="Women">Women</option>
                <option value="Men">Men</option>
                <option value="Unisex">Unisex</option>
                <option value="Girls">Girls</option>
                <option value="Boys">Boys</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Colour *</label>
              <input
                type="text"
                required
                placeholder="e.g. Indigo Blue, Rust Brown"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Material / Fabric *</label>
              <input
                type="text"
                required
                placeholder="e.g. 100% Khadi Cotton, Chanderi Silk"
                value={material}
                onChange={(e) => setMaterial(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Condition *</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ItemCondition)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              >
                <option value="New with tags">New with tags</option>
                <option value="Like new">Like new (Barely worn, no flaws)</option>
                <option value="Good">Good (Minor signs of gentle wear)</option>
                <option value="Fair">Fair (Noticeable wear/patina)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">Age of Item *</label>
              <select
                value={ageOfItem}
                onChange={(e) => setAgeOfItem(e.target.value as ItemAge)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-2.5 text-xs sm:text-sm text-charcoal focus:outline-none focus:border-forest"
              >
                <option value="Under 6 months">Under 6 months</option>
                <option value="6-12 months">6 to 12 months</option>
                <option value="1-2 years">1 to 2 years</option>
                <option value="2+ years">2+ years</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Mandatory Raw Media Checklist */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base text-charcoal">
              2. Mandatory Raw Media (4 Photos + 1 Video)
            </h2>
          </div>
          <MediaChecklist media={media} onChange={setMedia} />
        </div>

        {/* Section 3: Pricing & Seller Payout Calculation */}
        <div className="bg-white rounded-2xl border border-warm p-5 sm:p-6 space-y-4">
          <h2 className="font-semibold text-base text-charcoal pb-2 border-b border-warm">
            3. Pricing & Your Payout Calculation
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">
                Selling Price (₹) * (Min ₹{settings.minListingPrice})
              </label>
              <input
                type="number"
                required
                min={settings.minListingPrice}
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-3 text-lg font-bold text-forest focus:outline-none focus:border-forest font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-charcoal-muted mb-1">
                Original Retail MRP (Optional)
              </label>
              <input
                type="number"
                min={0}
                placeholder="e.g. 1999"
                value={originalPrice || ''}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-xl p-3 text-sm text-charcoal focus:outline-none focus:border-forest font-mono"
              />
            </div>
          </div>

          {/* Transparent Commission & Payout Box */}
          <div className="bg-[#FAF7F2] rounded-xl p-4 border border-warm/80 space-y-2 text-xs sm:text-sm">
            <div className="flex justify-between items-center text-charcoal-muted">
              <span>Listing Price</span>
              <span className="font-mono font-medium text-charcoal">₹{price}</span>
            </div>
            <div className="flex justify-between items-center text-charcoal-muted">
              <span>Punarwear Commission (Flat fee based on price tier)</span>
              <span className="font-mono text-terracotta">- ₹{commission}</span>
            </div>
            {shippingDeduction > 0 && (
              <div className="flex justify-between items-center text-charcoal-muted">
                <span>Shipping Deduction (You chose &quot;I pay shipping&quot;)</span>
                <span className="font-mono text-terracotta">- ₹{shippingDeduction}</span>
              </div>
            )}
            <div className="pt-2 border-t border-warm flex justify-between items-center font-bold text-base text-forest">
              <span>Estimated Seller Payout</span>
              <span className="font-mono text-lg">₹{estimatedPayout.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[11px] text-charcoal-muted pt-1">
              Money is released directly to your verified UPI/bank account 5 days after successful courier delivery.
            </p>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-charcoal-muted flex items-center gap-1.5">
            {!isMediaComplete && (
              <span className="text-amber-700 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                Upload all 4 photos and 1 daylight video to enable submission.
              </span>
            )}
            {contactCheck.hasContactInfo && (
              <span className="text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                Remove contact numbers or links from title and description.
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Link
              href="/seller/listings"
              className="flex-1 sm:flex-none text-center px-4 py-2.5 rounded-full border border-warm text-xs font-medium text-charcoal hover:bg-[#FAF7F2]"
            >
              Cancel
            </Link>
            <Button
              type="submit"
              variant="accent"
              disabled={!canSubmit || isSubmitting}
              isLoading={isSubmitting}
              className="flex-1 sm:flex-none"
            >
              Submit Listing for Review
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
