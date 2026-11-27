import { NextResponse } from 'next/server';
import { razorpayService } from '@/lib/razorpay';
import { z } from 'zod';

const VerifySchema = z.object({
  orderId: z.string(),
  paymentId: z.string(),
  signature: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderId, paymentId, signature } = VerifySchema.parse(body);

    const isValid = razorpayService.verifyPaymentSignature({
      orderId,
      paymentId,
      signature: signature || '',
    });

    if (!isValid) {
      return NextResponse.json(
        { success: false, error: 'Payment signature verification failed' },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Payment verified and held in platform escrow',
      orderId,
      paymentId,
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Verification failed' }, { status: 500 });
  }
}

