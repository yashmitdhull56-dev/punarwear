import crypto from 'crypto';

export interface RazorpayOrderInput {
  amountInRupees: number;
  receiptId: string;
  notes?: Record<string, string>;
}

export interface RazorpayOrderResult {
  id: string;
  amount: number; // in paise
  currency: string;
  receipt: string;
  status: string;
}

export class RazorpayService {
  private keyId: string;
  private keySecret: string;
  private isConfigured: boolean;

  constructor() {
    this.keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_punarwear_mock';
    this.keySecret = process.env.RAZORPAY_KEY_SECRET || 'punarwear_secret_mock';
    this.isConfigured = Boolean(
      process.env.RAZORPAY_KEY_ID &&
      process.env.RAZORPAY_KEY_SECRET &&
      !process.env.RAZORPAY_KEY_ID.includes('mock')
    );
  }

  getKeyId(): string {
    return this.keyId;
  }

  /**
   * Creates a Razorpay Order.
   * If live credentials are provided, calls Razorpay Orders API.
   * Otherwise returns a mock order for seamless local testing.
   */
  async createOrder(input: RazorpayOrderInput): Promise<RazorpayOrderResult> {
    const amountInPaise = Math.round(input.amountInRupees * 100);

    if (this.isConfigured) {
      try {
        const auth = Buffer.from(`${this.keyId}:${this.keySecret}`).toString('base64');
        const response = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Basic ${auth}`,
          },
          body: JSON.stringify({
            amount: amountInPaise,
            currency: 'INR',
            receipt: input.receiptId,
            notes: input.notes,
          }),
        });

        const data = await response.json();
        if (data.id) {
          return {
            id: data.id,
            amount: data.amount,
            currency: data.currency,
            receipt: data.receipt,
            status: data.status,
          };
        }
      } catch (err) {
        console.warn('[Razorpay] Order creation failed, falling back to mock mode:', err);
      }
    }

    // Mock order for testing
    return {
      id: `order_pnr_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      amount: amountInPaise,
      currency: 'INR',
      receipt: input.receiptId,
      status: 'created',
    };
  }

  /**
   * Verifies Razorpay payment signature
   */
  verifyPaymentSignature(params: {
    orderId: string;
    paymentId: string;
    signature: string;
  }): boolean {
    // In mock/test sandbox mode without live keys, allow verified test tokens
    if (!this.isConfigured) {
      return Boolean(params.orderId && params.paymentId);
    }

    try {
      const generatedSignature = crypto
        .createHmac('sha256', this.keySecret)
        .update(`${params.orderId}|${params.paymentId}`)
        .digest('hex');

      return generatedSignature === params.signature;
    } catch {
      return false;
    }
  }

  /**
   * Razorpay Route / Payout preparation stub:
   * Structured so seller payouts can later use Razorpay Route or Fund Accounts.
   */
  async prepareSellerRouteTransfer(params: {
    sellerAccountId?: string;
    amountInRupees: number;
    currency: string;
    orderId: string;
  }): Promise<{ transferId: string; status: string }> {
    // When live Razorpay Route linked account is connected, transfers call /v1/transfers
    return {
      transferId: `trf_route_${Date.now()}_${params.orderId}`,
      status: 'scheduled_for_payout',
    };
  }
}

export const razorpayService = new RazorpayService();

