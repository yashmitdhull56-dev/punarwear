import { NextResponse } from 'next/server';
import { z } from 'zod';
import { validateNoContactInfo } from '@/lib/sanitize';
import { SAMPLE_LISTINGS } from '@/lib/mock-data';

const ListingSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.enum(['Women', 'Men', 'Ethnic', 'Kids', 'Vintage']),
  subcategory: z.string().min(2),
  brand: z.string().optional(),
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size']),
  genderFit: z.enum(['Women', 'Men', 'Unisex', 'Girls', 'Boys']),
  colour: z.string().min(2),
  material: z.string().min(2),
  condition: z.enum(['New with tags', 'Like new', 'Good', 'Fair']),
  ageOfItem: z.enum(['Under 6 months', '6-12 months', '1-2 years', '2+ years']),
  price: z.number().min(50, 'Price must be at least ₹50'),
  originalPrice: z.number().optional(),
  shippingPaidBy: z.enum(['seller', 'buyer']),
  media: z.object({
    frontPhoto: z.string().url('Front photo URL required'),
    backPhoto: z.string().url('Back photo URL required'),
    brandTagPhoto: z.string().url('Brand & size tag photo required'),
    flawOrProofPhoto: z.string().url('Flaw or condition proof photo required'),
    naturalLightVideo: z.string().url('Natural light video URL required'),
  }),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const priceMax = searchParams.get('priceMax');

  // Strip sellerId and internal fields to guarantee buyer anonymity (Rule 2)
  let results = SAMPLE_LISTINGS.filter((l) => l.status === 'live').map(
    ({ sellerId, rejectionReason, removalReason, ...publicSafe }) => publicSafe
  );

  if (category) {
    results = results.filter((r) => r.category === category);
  }

  if (priceMax) {
    const max = Number(priceMax);
    results = results.filter((r) => r.price <= max);
  }

  return NextResponse.json({
    success: true,
    count: results.length,
    listings: results,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // 1. Zod input validation
    const parsed = ListingSchema.parse(body);

    // 2. Strict Server-Side Contact Info Blocker (Rule 2)
    const titleCheck = validateNoContactInfo(parsed.title);
    const descCheck = validateNoContactInfo(parsed.description);

    if (titleCheck.hasContactInfo || descCheck.hasContactInfo) {
      return NextResponse.json(
        {
          success: false,
          error: 'Contact information (phone, email, social handles, or links) is strictly prohibited on Punarwear.',
          details: [...titleCheck.errors, ...descCheck.errors],
        },
        { status: 400 }
      );
    }

    // New listings always move to pending status for admin quality verification
    const newListing = {
      id: `pnr_${Date.now()}`,
      ...parsed,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: 'Garment submitted for administrative raw media verification.',
      listing: newListing,
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

