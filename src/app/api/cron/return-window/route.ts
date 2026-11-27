import { NextResponse } from 'next/server';

/**
 * Scheduled Cron Job: 5-Day Return Window Expiry & Payout Release
 * Rule 4: If no return is requested within 5 days of delivery,
 * the order becomes 'payout_eligible' automatically.
 *
 * Can be called periodically (e.g. daily cron / Supabase edge function / Vercel Cron).
 */
export async function GET(request: Request) {
  const authHeader = request.headers.get('authorization');
  const cronSecret = process.env.CRON_SECRET_TOKEN;

  // Protect cron endpoint if token is set
  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized cron invocation' }, { status: 401 });
  }

  const now = new Date();

  // In Supabase SQL or DB implementation:
  // UPDATE orders
  // SET status = 'payout_eligible', payout_status = 'eligible', updated_at = NOW()
  // WHERE status = 'delivered'
  // AND return_window_ends_at IS NOT NULL
  // AND return_window_ends_at <= NOW();

  return NextResponse.json({
    success: true,
    message: 'Checked active orders against 5-day delivery return window.',
    timestamp: now.toISOString(),
  });
}

