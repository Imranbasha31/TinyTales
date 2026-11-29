import Razorpay from 'razorpay';

let razorpayInstance: Razorpay | null = null;

export function getRazorpayClient(): Razorpay {
  if (!razorpayInstance) {
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      throw new Error('Razorpay credentials (RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET) are not configured');
    }
    razorpayInstance = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });
  }
  return razorpayInstance;
}

export interface RazorpayOrderOptions {
  amount: number;
  currency: string;
  receipt: string;
  notes?: Record<string, string>;
}

export async function createRazorpayOrder(options: RazorpayOrderOptions) {
  try {
    const order = await getRazorpayClient().orders.create({
      amount: options.amount,
      currency: options.currency,
      receipt: options.receipt,
      notes: options.notes,
    });
    return order;
  } catch (error) {
    console.error('Razorpay order creation failed:', error);
    throw new Error('Failed to create payment order');
  }
}

export function verifyPaymentSignature(
  orderId: string,
  paymentId: string,
  signature: string
): boolean {
  const crypto = require('crypto');
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  
  if (!keySecret) {
    console.error('RAZORPAY_KEY_SECRET not configured');
    return false;
  }

  const generatedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
    
  // Use timing-safe comparison
  if (signature.length !== generatedSignature.length) {
    return false;
  }
  
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(generatedSignature)
  );
}

// Generate idempotency key for payment requests
export function generateIdempotencyKey(orderId: string, userId: string): string {
  const crypto = require('crypto');
  return crypto
    .createHash('sha256')
    .update(`${orderId}:${userId}:${Date.now()}`)
    .digest('hex')
    .substring(0, 32);
}

// Validate payment amount matches order total
export function validatePaymentAmount(
  orderTotal: number,
  paymentAmount: number,
  currency: string = 'INR'
): { valid: boolean; error?: string } {
  // Convert to smallest currency unit (paise for INR)
  const expectedAmount = Math.round(orderTotal * 100);
  
  if (paymentAmount !== expectedAmount) {
    return {
      valid: false,
      error: `Payment amount mismatch. Expected ${expectedAmount}, got ${paymentAmount}`,
    };
  }
  
  if (currency !== 'INR') {
    return {
      valid: false,
      error: `Unsupported currency: ${currency}`,
    };
  }
  
  return { valid: true };
}