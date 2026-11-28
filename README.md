# Punarwear (पुनर्वेयर) 🌿
> **"Wear it again."** — India's trusted resale marketplace for mindful wardrobes.

Punarwear is a full-stack Indian pre-owned fashion marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase** (Postgres, Storage, Auth, RLS), **Razorpay** (Escrow & Route payouts), and **NimbusPost** (all-India courier logistics: Delhivery, Blue Dart, Shadowfax, DTDC, Xpressbees).

---

## 🚀 Direct Deployment to Netlify (Live in Minutes)

This project is pre-configured for **Netlify** with [`netlify.toml`](./netlify.toml) and `@netlify/plugin-nextjs` (Next.js App Router runtime).

### Method 1: Push to GitHub & Connect to Netlify (Recommended)
1. Initialize Git and push this `punarwear` folder to a new private or public repository on GitHub / GitLab:
   ```bash
   git init
   git add .
   git commit -m "feat: complete punarwear marketplace"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/punarwear.git
   git push -u origin main
   ```
2. Log into [app.netlify.com](https://app.netlify.com).
3. Click **"Add new site" ➔ "Import an existing project"**.
4. Select **GitHub** and choose your `punarwear` repository.
5. Netlify will automatically detect:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
   - **Plugin:** `@netlify/plugin-nextjs` (configured in `netlify.toml`)
6. In **Site configuration ➔ Environment variables**, add your environment variables (see `.env.example`).
7. Click **"Deploy site"**. Netlify will build and provide your live `https://your-site-name.netlify.app` URL!

---

### Method 2: Deploy Directly via Netlify CLI (Without Git)
You can deploy directly from your local terminal using the Netlify CLI:
```bash
# 1. Log in to your Netlify account (opens browser to authorize)
npx netlify login

# 2. Initialize and link a new site on Netlify
npx netlify init

# 3. Build and deploy directly to production
npx netlify deploy --build --prod
```

---

## 📦 NimbusPost Logistics Integration

We use **NimbusPost** as our primary logistics aggregator covering doorstep pickups across India with automated courier assignment (Delhivery, Blue Dart, Shadowfax, DTDC, Xpressbees).

- Code implementation: [`src/lib/shipping/nimbuspost.ts`](./src/lib/shipping/nimbuspost.ts)
- Abstract interface: [`src/lib/shipping/types.ts`](./src/lib/shipping/types.ts)
- Factory provider: [`src/lib/shipping/index.ts`](./src/lib/shipping/index.ts)

### Enabling Live NimbusPost Credentials
In your `.env.local` or in the Netlify Dashboard (under **Site configuration ➔ Environment variables**):
```env
NIMBUSPOST_ENABLED=true
NIMBUSPOST_API_EMAIL=your-nimbuspost-email@domain.com
NIMBUSPOST_API_PASSWORD=your-nimbuspost-password
```
When `NIMBUSPOST_ENABLED=false` or credentials are not yet entered, the application runs in high-fidelity sandbox mode, generating realistic Indian courier tracking codes (`NP-DEL-XXXXXXXX`) with live timeline events.

---

## 🎨 Brand & Design System

- **Warm Cream Background:** `#FAF7F2`
- **Deep Forest Green Primary:** `#1F4D3A`
- **Terracotta Accent:** `#C8553D`
- **Charcoal Text:** `#222222`
- **Warm Grey Borders:** `#E6E1D8`
- **Typography:** *Playfair Display* for headings and brand serif, *Inter* for body and interface.
- **Mobile-First UX:** Sticky mobile bottom navigation, touch targets ($\ge 44\text{px}$), smooth filter drawers, lazy-loaded media, skeleton loaders, and zero clutter.

---

## ⚖️ Core Business Rules Implemented

1. **Commission Per Sale Only:**
   - **Zero subscription fees & zero listing fees.**
   - Stored in an admin-editable settings table with live commission tiers:
     - **Price below ₹100:** ₹5 platform commission
     - **₹100 to ₹500:** ₹20 platform commission
     - **Above ₹500:** ₹50 platform commission
   - Admin-editable **minimum listing price** (default ₹100).
   - Dedicated **"Under ₹500"** thrift showcase on the homepage and browse filters.

2. **Strict Buyer & Seller Anonymity (Zero Contact Exchange):**
   - Seller identity (name, phone, city, profile) is **NEVER** shown to buyers on listings, order tracking, or in public API responses.
   - Real-time client-side and server-side sanitizer blocks phone numbers, emails, social handles (`@instagram`, `wa.me`), and external links in listing titles and descriptions.
   - No direct buyer-seller messaging or phone calls. All verification and dispute resolution is mediated by Punarwear administrators.

3. **Escrow Order State Machine:**
   - Buyer pays Punarwear first via Razorpay. Money is held securely in platform escrow.
   - Order progression:
     ```
     placed ➔ paid ➔ pickup_scheduled ➔ picked_up ➔ delivered ➔ return_window (5 days) ➔ payout_eligible ➔ paid_out
     ```
   - Alternative return path:
     ```
     return_requested ➔ return_approved / return_rejected ➔ refunded
     ```

4. **5-Day Return Guarantee & Unboxing Video Policy:**
   - Returns are permitted **strictly within 5 days of delivery** and **ONLY if the item does not match the listed images or described condition**.
   - Buyer must choose a reason, add notes, upload comparison photos, and submit a **mandatory parcel unboxing video** (verifying parcel seal integrity).
   - Admin reviews the dispute using a side-by-side comparison screen (Listing original raw media vs Buyer claim evidence).
   - If no return is requested within 5 days, the order automatically transitions to `payout_eligible` via a scheduled job.

5. **Shipping Allocation Preference:**
   - At onboarding, each seller chooses who covers shipping:
     - **"Buyer pays":** Flat shipping fee (default ₹70) is added at checkout.
     - **"I pay" (Seller pays):** Buyer gets "Free Delivery" badge; ₹70 is deducted from the seller's net payout.
   - Abstract `ShippingProvider` interface with a `NimbusPostProvider` implementation and admin manual status overrides.

6. **Net Seller Payout Formula:**
   $$\text{Payout} = \text{Item Price} - \text{Commission} - \text{Shipping Fee (if seller pays)} - \text{Return Courier (if return was seller's fault)}$$

7. **Mandatory Raw Media Checklist for Listings:**
   - Every listing requires:
     1. Front photo (laid flat or on hanger in daylight)
     2. Back photo (reverse seams and hemline)
     3. Brand & size tag close-up
     4. Flaw or "no-flaws" condition proof close-up
     5. **Exactly ONE 10-30s natural daylight video** showing authentic fabric drape and texture
   - Submission is blocked until all 5 checklist items are uploaded.
   - Every submission starts in **"pending review"** queue for admin verification.
   - Admin can approve, reject with a reason, or **"Remove within 24 hours"**.
   - Seller warning system: 3 policy warnings result in automatic account suspension.

---

## 🗄️ Database Setup (Supabase)

To connect your Supabase project:
1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Go to **SQL Editor** in your Supabase dashboard.
3. Run the migrations in order:
   - `supabase/migrations/20261124_000001_initial_schema.sql` (Creates tables and constraints)
   - `supabase/migrations/20261124_000002_rls_policies.sql` (Enforces Row-Level Security & secure `public_listings` view)
   - `supabase/migrations/20261124_000003_seed_data.sql` (Inserts default settings and 12 Indian fashion listings)
4. Create two public Storage buckets in Supabase Storage:
   - `listing-media` (for seller photos & daylight videos)
   - `return-media` (for buyer return photos & unboxing videos)
5. Copy your Supabase URL, Anon Key, and Service Role Key into your Netlify Environment Variables.

---

## 💳 Payments Setup (Razorpay)

1. Sign up for a [Razorpay](https://razorpay.com) account.
2. In the Razorpay Dashboard, switch to **Test Mode**.
3. Navigate to **Account & Settings ➔ API Keys** and generate key credentials.
4. Add `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to your Netlify Environment Variables.
5. *(Future Route Payouts)*: The architecture in `src/lib/razorpay/index.ts` is structured with `prepareSellerRouteTransfer()` so that payouts can be directly routed to seller linked accounts or Razorpay X fund accounts.

---

## 📋 List of Assumptions

1. **Flat Shipping Default:** Set to ₹70 flat across India for pre-owned clothing packages (~0.5 kg). The settings table allows admin to adjust this rate at any time, and the NimbusPost integration handles live rates.
2. **Escrow Duration:** Default return window is 5 days from the exact recorded delivery timestamp. If no dispute is filed within 5 days, the order is automatically marked `payout_eligible`.
3. **Escrow Holding Model:** Funds are held in Punarwear's primary Razorpay account during the transaction and disbursed to the seller's UPI ID or bank account once the return window closes without dispute.
4. **Mandatory Unboxing Video Format:** Allowed as standard video links (e.g. Supabase Storage URLs, Cloudflare Stream, or direct video file uploads) to allow smooth mobile uploads without demanding gigabytes of bandwidth.
5. **Warning Threshold:** 3 warnings trigger an automated suspension flag on the seller profile (`is_suspended = true`). Suspended sellers are blocked by RLS and client validations from publishing new listings until reviewed by an admin.
6. **Local / Demo State:** The application includes a self-contained reactive store with sample state (`src/lib/store.ts` & `src/lib/mock-data.ts`) which persists to `localStorage`. This allows immediate, full end-to-end testing of buyer purchases, seller listing creations, and admin approvals right out of the box even before external API keys are configured.
#   p u n a r w e a r  
 #   p u n a r w e a r  
 