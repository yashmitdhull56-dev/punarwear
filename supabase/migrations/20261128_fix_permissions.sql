-- Punarwear Supabase Permissions & RLS Patch
-- Run this in Supabase SQL Editor to grant table access to anon & authenticated roles
-- and fix RLS subquery recursion.

-- 1. Grant table and schema usage to anon, authenticated, and service_role
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON ROUTINES TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO anon, authenticated, service_role;

-- 2. Create security-definer helper for seller ownership checks
-- (This prevents permission errors when anonymous visitors view listings)
CREATE OR REPLACE FUNCTION public.is_seller_owner(p_seller_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.seller_profiles
    WHERE id = p_seller_id AND user_id = auth.uid()
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Replace seller subquery policies on listings with the security-definer function
DROP POLICY IF EXISTS "Sellers can view own listings" ON public.listings;
CREATE POLICY "Sellers can view own listings"
  ON public.listings FOR SELECT
  USING (
    public.is_seller_owner(seller_id)
    OR public.is_admin()
  );

DROP POLICY IF EXISTS "Sellers can create listings" ON public.listings;
CREATE POLICY "Sellers can create listings"
  ON public.listings FOR INSERT
  WITH CHECK (
    public.is_seller_owner(seller_id)
  );

DROP POLICY IF EXISTS "Sellers can update own listings" ON public.listings;
CREATE POLICY "Sellers can update own listings"
  ON public.listings FOR UPDATE
  USING (
    public.is_seller_owner(seller_id)
    OR public.is_admin()
  );

-- 4. Enable public read access to platform settings
DROP POLICY IF EXISTS "Public can view platform settings" ON public.platform_settings;
CREATE POLICY "Public can view platform settings"
  ON public.platform_settings FOR SELECT
  TO PUBLIC USING (TRUE);

-- 5. Grant view permissions
GRANT SELECT ON public.public_listings TO anon, authenticated, service_role;
