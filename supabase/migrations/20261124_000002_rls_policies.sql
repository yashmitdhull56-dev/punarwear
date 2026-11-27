-- Row Level Security (RLS) Policies for Punarwear
-- Strictly enforce buyer-seller privacy and role segregation

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_warnings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.return_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_settings ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. Profiles Policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- 2. Seller Profiles Policies
-- CRITICAL PRIVACY RULE: Seller profiles are NEVER accessible to buyers!
CREATE POLICY "Sellers can view own seller profile"
  ON public.seller_profiles FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Sellers can update own seller profile"
  ON public.seller_profiles FOR UPDATE
  USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Sellers can insert own seller profile"
  ON public.seller_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 3. Listings Policies
-- Public can view live listings
CREATE POLICY "Anyone can view live listings"
  ON public.listings FOR SELECT
  USING (status = 'live');

-- Sellers can view all their own listings (draft, pending, live, sold, etc.)
CREATE POLICY "Sellers can view own listings"
  ON public.listings FOR SELECT
  USING (
    seller_id IN (SELECT id FROM public.seller_profiles WHERE user_id = auth.uid())
    OR public.is_admin()
  );

-- Sellers can create listings (all start as pending)
CREATE POLICY "Sellers can create listings"
  ON public.listings FOR INSERT
  WITH CHECK (
    seller_id IN (
      SELECT id FROM public.seller_profiles 
      WHERE user_id = auth.uid() AND is_suspended = FALSE
    )
  );

-- Sellers can update their own draft/live listings
CREATE POLICY "Sellers can update own listings"
  ON public.listings FOR UPDATE
  USING (
    seller_id IN (SELECT id FROM public.seller_profiles WHERE user_id = auth.uid())
    OR public.is_admin()
  );

-- Admins can update any listing (approve, reject, remove)
CREATE POLICY "Admins can update listings"
  ON public.listings FOR UPDATE
  USING (public.is_admin());

-- 4. Orders Policies
-- Buyers can view their own orders
CREATE POLICY "Buyers can view own orders"
  ON public.orders FOR SELECT
  USING (buyer_id = auth.uid() OR public.is_admin());

-- Sellers can view orders containing their listings (without buyer contact exchange)
CREATE POLICY "Sellers can view their fulfilled orders"
  ON public.orders FOR SELECT
  USING (
    listing_id IN (
      SELECT id FROM public.listings 
      WHERE seller_id IN (SELECT id FROM public.seller_profiles WHERE user_id = auth.uid())
    )
    OR public.is_admin()
  );

-- Buyers can insert orders
CREATE POLICY "Buyers can create orders"
  ON public.orders FOR INSERT
  WITH CHECK (buyer_id = auth.uid());

-- Admins can update orders (shipping, manual status, payouts)
CREATE POLICY "Admins can update orders"
  ON public.orders FOR UPDATE
  USING (public.is_admin());

-- 5. Return Requests Policies
CREATE POLICY "Buyers can view own return requests"
  ON public.return_requests FOR SELECT
  USING (buyer_id = auth.uid() OR public.is_admin());

CREATE POLICY "Buyers can create return requests"
  ON public.return_requests FOR INSERT
  WITH CHECK (buyer_id = auth.uid());

CREATE POLICY "Admins can review returns"
  ON public.return_requests FOR ALL
  USING (public.is_admin());

-- 6. Platform Settings Policies
CREATE POLICY "Public can view platform settings"
  ON public.platform_settings FOR SELECT
  TO PUBLIC USING (TRUE);

CREATE POLICY "Admins can modify platform settings"
  ON public.platform_settings FOR ALL
  USING (public.is_admin());

-- 7. Buyer-safe Secure View for Listings
-- Completely hides seller_id, rejection_reason, and removal_reason from public view
CREATE OR REPLACE VIEW public.public_listings AS
SELECT
  id,
  title,
  description,
  category,
  subcategory,
  brand,
  size,
  gender_fit,
  colour,
  material,
  condition,
  age_of_item,
  price,
  original_price,
  status,
  media,
  shipping_paid_by,
  views_count,
  likes_count,
  created_at,
  updated_at
FROM public.listings
WHERE status = 'live';

