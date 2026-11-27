-- Punarwear Marketplace Database Schema
-- Indian Resale Marketplace for Pre-owned Clothes
-- Tagline: "Wear it again."

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles (Auth Link)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'buyer' CHECK (role IN ('buyer', 'seller', 'admin')),
  full_name TEXT,
  phone TEXT,
  email TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Seller Profiles (Strictly segregated from buyer access)
CREATE TABLE IF NOT EXISTS public.seller_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  pickup_full_name TEXT NOT NULL,
  pickup_phone TEXT NOT NULL,
  pickup_address_line1 TEXT NOT NULL,
  pickup_address_line2 TEXT,
  pickup_city TEXT NOT NULL,
  pickup_state TEXT NOT NULL,
  pickup_pincode TEXT NOT NULL,
  pickup_landmark TEXT,
  payout_type TEXT NOT NULL DEFAULT 'upi' CHECK (payout_type IN ('upi', 'bank_account')),
  payout_upi_id TEXT,
  payout_account_holder_name TEXT,
  payout_account_number TEXT,
  payout_ifsc_code TEXT,
  payout_bank_name TEXT,
  shipping_preference TEXT NOT NULL DEFAULT 'buyer' CHECK (shipping_preference IN ('seller', 'buyer')),
  warnings_count INT NOT NULL DEFAULT 0 CHECK (warnings_count >= 0),
  is_suspended BOOLEAN NOT NULL DEFAULT FALSE,
  suspension_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_seller_user UNIQUE (user_id)
);

-- 3. Seller Warnings
CREATE TABLE IF NOT EXISTS public.seller_warnings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES public.seller_profiles(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  issued_by_admin UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Listings
CREATE TABLE IF NOT EXISTS public.listings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id UUID NOT NULL REFERENCES public.seller_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Women', 'Men', 'Ethnic', 'Kids', 'Vintage')),
  subcategory TEXT NOT NULL,
  brand TEXT,
  size TEXT NOT NULL CHECK (size IN ('XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size')),
  gender_fit TEXT NOT NULL CHECK (gender_fit IN ('Women', 'Men', 'Unisex', 'Girls', 'Boys')),
  colour TEXT NOT NULL,
  material TEXT NOT NULL,
  condition TEXT NOT NULL CHECK (condition IN ('New with tags', 'Like new', 'Good', 'Fair')),
  age_of_item TEXT NOT NULL CHECK (age_of_item IN ('Under 6 months', '6-12 months', '1-2 years', '2+ years')),
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 50),
  original_price NUMERIC(10, 2),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('draft', 'pending', 'live', 'sold', 'removed', 'rejected')),
  rejection_reason TEXT,
  removal_reason TEXT,
  -- Mandatory media checklist stored as structured JSON
  media JSONB NOT NULL,
  shipping_paid_by TEXT NOT NULL CHECK (shipping_paid_by IN ('seller', 'buyer')),
  views_count INT NOT NULL DEFAULT 0,
  likes_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Orders
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  buyer_id UUID NOT NULL REFERENCES public.profiles(id),
  listing_id UUID NOT NULL REFERENCES public.listings(id),
  item_price NUMERIC(10, 2) NOT NULL,
  shipping_fee NUMERIC(10, 2) NOT NULL DEFAULT 0,
  shipping_paid_by TEXT NOT NULL CHECK (shipping_paid_by IN ('seller', 'buyer')),
  commission_amount NUMERIC(10, 2) NOT NULL,
  total_amount_paid NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'placed' CHECK (
    status IN (
      'placed',
      'paid',
      'pickup_scheduled',
      'picked_up',
      'delivered',
      'return_window',
      'payout_eligible',
      'paid_out',
      'return_requested',
      'return_approved',
      'return_rejected',
      'refunded'
    )
  ),
  shipping_full_name TEXT NOT NULL,
  shipping_phone TEXT NOT NULL,
  shipping_address_line1 TEXT NOT NULL,
  shipping_address_line2 TEXT,
  shipping_city TEXT NOT NULL,
  shipping_state TEXT NOT NULL,
  shipping_pincode TEXT NOT NULL,
  tracking_number TEXT,
  courier_name TEXT,
  delivered_at TIMESTAMPTZ,
  return_window_ends_at TIMESTAMPTZ,
  seller_payout_amount NUMERIC(10, 2) NOT NULL,
  payout_status TEXT NOT NULL DEFAULT 'pending' CHECK (payout_status IN ('pending', 'eligible', 'paid', 'withheld')),
  payout_reference_id TEXT,
  paid_out_at TIMESTAMPTZ,
  payment_id TEXT,
  payment_order_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Returns Requests
CREATE TABLE IF NOT EXISTS public.return_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  buyer_id UUID NOT NULL REFERENCES public.profiles(id),
  reason TEXT NOT NULL CHECK (
    reason IN ('not_as_described', 'wrong_item', 'counterfeit_or_flawed', 'undisclosed_damage')
  ),
  notes TEXT NOT NULL,
  photos TEXT[] NOT NULL DEFAULT '{}',
  unboxing_video_url TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  seller_fault BOOLEAN DEFAULT FALSE,
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved_at TIMESTAMPTZ
);

-- 7. Platform Settings (Admin Editable)
CREATE TABLE IF NOT EXISTS public.platform_settings (
  id INT PRIMARY KEY DEFAULT 1,
  min_listing_price NUMERIC(10, 2) NOT NULL DEFAULT 100,
  flat_shipping_fee NUMERIC(10, 2) NOT NULL DEFAULT 70,
  return_window_days INT NOT NULL DEFAULT 5,
  tier_1_max NUMERIC(10, 2) NOT NULL DEFAULT 100,
  tier_1_fee NUMERIC(10, 2) NOT NULL DEFAULT 5,
  tier_2_max NUMERIC(10, 2) NOT NULL DEFAULT 500,
  tier_2_fee NUMERIC(10, 2) NOT NULL DEFAULT 20,
  tier_3_fee NUMERIC(10, 2) NOT NULL DEFAULT 50,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT single_row CHECK (id = 1)
);

-- Initial default settings row
INSERT INTO public.platform_settings (id, min_listing_price, flat_shipping_fee, return_window_days, tier_1_max, tier_1_fee, tier_2_max, tier_2_fee, tier_3_fee)
VALUES (1, 100, 70, 5, 100, 5, 500, 20, 50)
ON CONFLICT (id) DO NOTHING;

