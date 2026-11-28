import { NextResponse } from 'next/server';
import { z } from 'zod';
import crypto from 'crypto';
import { validateNoContactInfo } from '@/lib/sanitize';
import { supabaseAdmin } from '@/lib/supabase/server';
import { isAdminEmail } from '@/lib/auth-helpers';

const ListingSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.enum(['Women', 'Men', 'Ethnic', 'Kids', 'Vintage']),
  subcategory: z.string().min(1),
  brand: z.string().optional(),
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size']),
  genderFit: z.enum(['Women', 'Men', 'Unisex', 'Girls', 'Boys']),
  colour: z.string().min(1),
  material: z.string().min(1),
  condition: z.enum(['New with tags', 'Like new', 'Good', 'Fair']),
  ageOfItem: z.enum(['Under 6 months', '6-12 months', '1-2 years', '2+ years']),
  price: z.number().min(50, 'Price must be at least ₹50'),
  originalPrice: z.number().optional(),
  shippingPaidBy: z.enum(['seller', 'buyer']),
  userId: z.string().optional(),
  userEmail: z.string().email().optional(),
  media: z.object({
    frontPhoto: z.string().min(1, 'Front photo required'),
    backPhoto: z.string().min(1, 'Back photo required'),
    brandTagPhoto: z.string().min(1, 'Brand & size tag photo required'),
    flawOrProofPhoto: z.string().min(1, 'Flaw or condition proof photo required'),
    naturalLightVideo: z.string().min(1, 'Natural light video required'),
  }),
});

function mapRowToListing(row: any, includePrivate = false) {
  const base = {
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    subcategory: row.subcategory,
    brand: row.brand || undefined,
    size: row.size,
    genderFit: row.gender_fit,
    colour: row.colour,
    material: row.material,
    condition: row.condition,
    ageOfItem: row.age_of_item,
    price: Number(row.price),
    originalPrice: row.original_price ? Number(row.original_price) : undefined,
    status: row.status,
    media: typeof row.media === 'string' ? JSON.parse(row.media) : row.media,
    shippingPaidBy: row.shipping_paid_by,
    viewsCount: row.views_count || 0,
    likesCount: row.likes_count || 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };

  if (includePrivate) {
    return {
      ...base,
      sellerId: row.seller_id,
      rejectionReason: row.rejection_reason || undefined,
      removalReason: row.removal_reason || undefined,
    };
  }
  return base;
}

async function resolveSellerProfileIdByEmail(email?: string | null): Promise<string | null> {
  if (!email) return null;
  const clean = email.trim().toLowerCase();

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('id')
    .eq('email', clean)
    .maybeSingle();

  if (profile?.id) {
    const { data: sp } = await supabaseAdmin
      .from('seller_profiles')
      .select('id')
      .eq('user_id', profile.id)
      .maybeSingle();
    if (sp?.id) return sp.id;
  }
  return null;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const adminMode = searchParams.get('admin') === 'true';
    const userEmail = request.headers.get('x-user-email');

    const isAuthorizedAdmin = adminMode && isAdminEmail(userEmail);
    const mySellerId = await resolveSellerProfileIdByEmail(userEmail);

    let query = supabaseAdmin
      .from('listings')
      .select('*')
      .order('created_at', { ascending: false });

    if (!isAuthorizedAdmin) {
      if (mySellerId) {
        query = query.or(`status.eq.live,seller_id.eq.${mySellerId}`);
      } else {
        query = query.eq('status', 'live');
      }
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    const listings = (data || []).map((row) =>
      mapRowToListing(row, isAuthorizedAdmin || (Boolean(mySellerId) && row.seller_id === mySellerId))
    );

    return NextResponse.json({
      success: true,
      count: listings.length,
      mySellerId,
      listings,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Internal error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = ListingSchema.parse(body);

    const titleCheck = validateNoContactInfo(parsed.title);
    const descCheck = validateNoContactInfo(parsed.description);

    if (titleCheck.hasContactInfo || descCheck.hasContactInfo) {
      return NextResponse.json(
        {
          success: false,
          error: 'Contact information (phone, email, social handles, or links) is prohibited.',
        },
        { status: 400 }
      );
    }

    // Resolve real Supabase auth.users UUID
    const isUuid = (v?: string) => Boolean(v && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v));
    let profileId = isUuid(parsed.userId) ? parsed.userId! : '';

    if (!profileId && parsed.userEmail) {
      const cleanEmail = parsed.userEmail.trim().toLowerCase();
      const { data: existingProfile } = await supabaseAdmin
        .from('profiles')
        .select('id')
        .eq('email', cleanEmail)
        .maybeSingle();

      if (existingProfile?.id) {
        profileId = existingProfile.id;
      } else {
        // Look up in auth.users via admin API
        const { data: usersList } = await supabaseAdmin.auth.admin.listUsers({ perPage: 1000 });
        const matched = usersList?.users?.find((u) => u.email?.toLowerCase() === cleanEmail);
        if (matched?.id) {
          profileId = matched.id;
        }
      }
    }

    if (!profileId) {
      return NextResponse.json(
        { success: false, error: 'Please sign out and sign back in to submit listings.' },
        { status: 401 }
      );
    }

    // Ensure profile exists
    const { error: profileErr } = await supabaseAdmin.from('profiles').upsert(
      {
        id: profileId,
        email: parsed.userEmail?.trim().toLowerCase() || `seller_${profileId.slice(0, 8)}@punarwear.in`,
        role: isAdminEmail(parsed.userEmail) ? 'admin' : 'seller',
      },
      { onConflict: 'id' }
    );

    if (profileErr) {
      return NextResponse.json({ success: false, error: `Profile error: ${profileErr.message}` }, { status: 500 });
    }

    // Find or create seller_profile
    let { data: sellerProfile } = await supabaseAdmin
      .from('seller_profiles')
      .select('id')
      .eq('user_id', profileId)
      .maybeSingle();

    if (!sellerProfile) {
      const sellerProfileId = crypto.randomUUID();
      const { data: createdSeller, error: sellerErr } = await supabaseAdmin
        .from('seller_profiles')
        .insert({
          id: sellerProfileId,
          user_id: profileId,
          phone: '0000000000',
          pickup_full_name: parsed.userEmail?.split('@')[0] || 'Seller',
          pickup_phone: '0000000000',
          pickup_address_line1: 'Pending Pickup Address',
          pickup_city: 'India',
          pickup_state: 'India',
          pickup_pincode: '110001',
          payout_type: 'upi',
          shipping_preference: parsed.shippingPaidBy,
        })
        .select('id')
        .single();

      if (sellerErr) {
        return NextResponse.json({ success: false, error: `Seller profile error: ${sellerErr.message}` }, { status: 500 });
      }
      sellerProfile = createdSeller;
    }

    const listingId = crypto.randomUUID();
    const { data: inserted, error: insertErr } = await supabaseAdmin
      .from('listings')
      .insert({
        id: listingId,
        seller_id: sellerProfile.id,
        title: parsed.title,
        description: parsed.description,
        category: parsed.category,
        subcategory: parsed.subcategory,
        brand: parsed.brand || null,
        size: parsed.size,
        gender_fit: parsed.genderFit,
        colour: parsed.colour,
        material: parsed.material,
        condition: parsed.condition,
        age_of_item: parsed.ageOfItem,
        price: parsed.price,
        original_price: parsed.originalPrice || null,
        status: 'pending',
        media: parsed.media,
        shipping_paid_by: parsed.shippingPaidBy,
      })
      .select('*')
      .single();

    if (insertErr) {
      return NextResponse.json({ success: false, error: `Listing error: ${insertErr.message}` }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      sellerProfileId: sellerProfile.id,
      listing: mapRowToListing(inserted, true),
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: err.message || 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const userEmail = request.headers.get('x-user-email');
    if (!isAdminEmail(userEmail)) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 403 });
    }

    const body = await request.json();
    const { id, status, reason } = body;

    if (!id || !status) {
      return NextResponse.json({ success: false, error: 'Missing id or status' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('listings')
      .update({
        status,
        rejection_reason: status === 'rejected' ? reason : null,
        removal_reason: status === 'removed' ? reason : null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select('*')
      .single();

    if (error) {
      return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      listing: mapRowToListing(data, true),
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Internal error' }, { status: 500 });
  }
}
