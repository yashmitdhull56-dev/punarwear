import { NextResponse } from 'next/server';
import { razorpayService } from '@/lib/razorpay';
import { z } from 'zod';

const CreateOrderSchema = z.object({
  amountInRupees: z.number().positive(),
  receiptId: z.string(),
  notes: z.record(z.string(), z.string()).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amountInRupees, receiptId, notes } = CreateOrderSchema.parse(body);

    const order = await razorpayService.createOrder({
      amountInRupees,
      receiptId,
      notes,
    });

    return NextResponse.json({
      success: true,
      order,
      keyId: razorpayService.getKeyId(),
    });
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ success: false, errors: err.issues }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: 'Payment initialization failed' }, { status: 500 });
  }
}

