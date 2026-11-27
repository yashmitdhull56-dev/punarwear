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
import { Tag, Sparkles, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewListingPage() {
  const router = useRouter();
  const { addListing, settings, sellers, currentUserId } = useStore();
  const currentSeller = sellers[0];

  // Listing Fields State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Ethnic');
  const [subcategory, setSubcategory] = useState('Kurtas');
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState<ItemSize>('M');
  const [genderFit, setGenderFit] = useState<ItemGenderFit>('Women');
  const [colour, setColour] = useState('Indigo Blue');
  const [material, setMaterial] = useState('Pure Cotton Khadi');
  const [condition, setCondition] = useState<ItemCondition>('Like new');
  const [ageOfItem, setAgeOfItem] = useState<ItemAge>('Under 6 months');
  const [price, setPrice] = useState<number>(450);
  const [originalPrice, setOriginalPrice] = useState<number>(1800);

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

  const handleQuickFill = () => {
    setTitle('Fabindia Indigo Pure Khadi Cotton Short Kurta');
    setDescription(
      'Worn twice for family brunch. Pure breathable woven cotton with subtle slub texture and mandarin collar. Freshly dry-cleaned, zero stains, tears or color fading.'
    );
    setCategory('Ethnic');
    setSubcategory('Kurtas');
    setBrand('Fabindia');
    setSize('M');
    setGenderFit('Men');
    setColour('Indigo Blue');
    setMaterial('100% Khadi Cotton');
    setCondition('Like new');
    setAgeOfItem('Under 6 months');
    setPrice(450);
    setOriginalPrice(1699);
    setMedia({
      frontPhoto: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800',
      backPhoto: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
      brandTagPhoto: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800',
      flawOrProofPhoto: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800',
      naturalLightVideo: 'https://assets.mixkit.co/videos/preview/mixkit-folds-of-a-cotton-shirt-under-daylight-41885-large.mp4',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!canSubmit) {
      alert('Please complete all mandatory fields, upload all 5 required raw media files, and ensure no contact info is present.');
      return;
    }

    setIsSubmitting(true);

    addListing({
      sellerId: currentSeller?.id || 'seller_001',
      title: title.trim(),
      description: description.trim(),
      category,
      subcategory,
      brand: brand.trim() || undefined,
      size,
      genderFit,
      colour: colour.trim(),
      material: material.trim(),
      condition,
      ageOfItem,
      price,
      originalPrice: originalPrice || undefined,
      status: 'pending', // strict rule: always pending admin approval
      media,
      shippingPaidBy: currentSeller?.shippingPreference || 'buyer',
    });

    setTimeout(() => {
      setIsSubmitting(false);
      router.push('/seller/listings?submitted=true');
    }, 600);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Back button */}
      <Link
        href="/seller/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal-muted hover:text-forest"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Seller Studio</span>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-forest font-semibold bg-forest-light px-3 py-1 rounded-full mb-1">
            <Tag className="w-3.5 h-3.5 text-terracotta" />
            <span>Listing Submission</span>
          </div>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold text-charcoal">
            List a Pre-Owned Garment
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
            Zero listing fee. Only fair commission when your item sells.
          </p>
        </div>

        <button
          type="button"
          onClick={handleQuickFill}
          className="text-xs font-medium text-forest bg-white border border-warm hover:border-forest px-4 py-2 rounded-full transition-all flex items-center gap-1.5 shadow-xs w-fit"
        >
          <Sparkles className="w-3.5 h-3.5 text-terracotta" />
          <span>Demo Auto-fill Listing</span>
        </button>
      </div>

      {/* Mandatory Rules Banner */}
      <SellerRulesBanner />

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* 1. Mandatory Media Checklist */}
        <MediaChecklist media={media} onChange={setMedia} />

        {/* 2. Item Basics Card */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <h2 className="font-semibold text-base text-charcoal pb-3 border-b border-warm">
            1. Garment Details
          </h2>

          <div className="space-y-4 text-xs sm:text-sm">
            {/* Title */}
            <div>
              <label className="block font-medium text-charcoal mb-1">Listing Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. Fabindia Pure Cotton Indigo Short Kurta with Wooden Buttons"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            {/* Category & Subcategory */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-charcoal mb-1">Department / Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ItemCategory)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                >
                  <option value="Ethnic">Ethnic & Festive</option>
                  <option value="Women">Women</option>
                  <option value="Men">Men</option>
                  <option value="Vintage">Vintage & Archival</option>
                  <option value="Kids">Kids & Junior</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Subcategory *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kurtas, Sarees, Blazers, Denim, Dresses"
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            {/* Brand, Size, Gender */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-medium text-charcoal mb-1">Brand (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Zara, Fabindia, Biba, H&M"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Size *</label>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value as ItemSize)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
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
                <label className="block font-medium text-charcoal mb-1">Gender / Fit *</label>
                <select
                  value={genderFit}
                  onChange={(e) => setGenderFit(e.target.value as ItemGenderFit)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                >
                  <option value="Women">Women</option>
                  <option value="Men">Men</option>
                  <option value="Unisex">Unisex</option>
                  <option value="Girls">Girls</option>
                  <option value="Boys">Boys</option>
                </select>
              </div>
            </div>

            {/* Material & Colour */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-charcoal mb-1">Colour *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Indigo Blue, Deep Emerald, Rust"
                  value={colour}
                  onChange={(e) => setColour(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Material / Fabric *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 100% Khadi Cotton, Chanderi Silk, Linen"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                />
              </div>
            </div>

            {/* Condition & Age */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-medium text-charcoal mb-1">Condition *</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ItemCondition)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                >
                  <option value="New with tags">New with tags</option>
                  <option value="Like new">Like new (worn 1-2 times, pristine)</option>
                  <option value="Good">Good (minor signs of wear, well cared for)</option>
                  <option value="Fair">Fair (functional with visible flaws shown in photo)</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-charcoal mb-1">Age of Item *</label>
                <select
                  value={ageOfItem}
                  onChange={(e) => setAgeOfItem(e.target.value as ItemAge)}
                  className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
                >
                  <option value="Under 6 months">Under 6 months</option>
                  <option value="6-12 months">6-12 months</option>
                  <option value="1-2 years">1-2 years</option>
                  <option value="2+ years">2+ years</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block font-medium text-charcoal mb-1">Item Description *</label>
              <textarea
                required
                rows={4}
                placeholder="Mention fit, measurements, washing care, and any honest minor details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
            </div>

            {/* Anti-Contact Detection Warning (Rule 2) */}
            <ContactInfoSanitizerWarning title={title} description={description} />
          </div>
        </div>

        {/* 3. Pricing & Commission Tier Breakdown */}
        <div className="bg-white rounded-2xl border border-warm p-5 space-y-4">
          <h2 className="font-semibold text-base text-charcoal pb-3 border-b border-warm">
            2. Price & Payout Calculation
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div>
              <label className="block font-medium text-charcoal mb-1">
                Your Selling Price (₹) *
              </label>
              <input
                type="number"
                min={settings.minListingPrice}
                step={10}
                required
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal font-bold text-base focus:outline-none focus:border-forest"
              />
              <span className="text-[11px] text-charcoal-muted mt-1 block">
                Minimum price: ₹{settings.minListingPrice}
              </span>
            </div>

            <div>
              <label className="block font-medium text-charcoal mb-1">
                Original Retail MRP (₹, Optional)
              </label>
              <input
                type="number"
                min={price}
                value={originalPrice || ''}
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="w-full bg-[#FAF7F2] border border-warm rounded-lg p-2.5 text-charcoal focus:outline-none focus:border-forest"
              />
              <span className="text-[11px] text-charcoal-muted mt-1 block">
                Helps calculate buyer discount percentage
              </span>
            </div>
          </div>

          {/* Transparent Commission Breakdown Box */}
          <div className="p-4 bg-[#FAF7F2] rounded-xl border border-warm space-y-2 text-xs">
            <h4 className="font-semibold text-charcoal">Transparent Payout Breakdown:</h4>
            
            <div className="flex justify-between text-charcoal-muted">
              <span>Item Selling Price:</span>
              <span className="font-bold text-charcoal">₹{price}</span>
            </div>

            <div className="flex justify-between text-charcoal-muted">
              <span>
                Punarwear Commission ({price < 100 ? '< ₹100' : price <= 500 ? '₹100-₹500 tier' : '> ₹500 tier'}):
              </span>
              <span className="text-terracotta font-medium">- ₹{commission}</span>
            </div>

            <div className="flex justify-between text-charcoal-muted">
              <span>
                Shipping Fee ({currentSeller?.shippingPreference === 'seller' ? 'Seller Pays' : 'Buyer Pays'}):
              </span>
              <span>
                {shippingDeduction > 0 ? (
                  <span className="text-terracotta font-medium">- ₹{shippingDeduction}</span>
                ) : (
                  <strong className="text-forest font-semibold">₹0 (Paid by Buyer)</strong>
                )}
              </span>
            </div>

            <div className="pt-2 border-t border-warm flex justify-between font-bold text-sm text-forest">
              <span>Your Estimated Payout:</span>
              <span className="text-base">₹{estimatedPayout}</span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="space-y-3">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={isSubmitting}
            disabled={!canSubmit}
            className="w-full text-base font-bold shadow-md"
          >
            Submit for Admin Review (Pending Queue)
          </Button>

          {!isMediaComplete && (
            <p className="text-xs text-center text-rose-700 font-medium">
              * Please complete all 5 uploads in the Raw Media Checklist above to unlock submission.
            </p>
          )}

          <p className="text-[11px] text-center text-charcoal-muted">
            All listings are reviewed by Punarwear administrators within 24 hours to verify raw daylight media authenticity.
          </p>
        </div>
      </form>
    </div>
  );
}

