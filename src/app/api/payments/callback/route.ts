import { NextResponse } from 'next/server';
import {
  ensurePhajaySocket,
  markPaymentFromCallback,
} from '@/lib/phajay-realtime';

/**
 * PhaJay webhook callback.
 * Configure in portal → Settings → Webhook:
 *   https://your-domain.com/api/payments/callback
 *
 * Docs: https://payment-doc.lailaolab.com/v1/connect-payment-QR/subscription
 */
export async function POST(request: Request) {
  try {
    const payload = await request.json();
    console.info('[phajay/callback]', {
      status: payload?.status,
      transactionId: payload?.transactionId,
      txnAmount: payload?.txnAmount,
      paymentMethod: payload?.paymentMethod,
      tag1: payload?.tag1,
      billNumber: payload?.billNumber,
    });

    const record = markPaymentFromCallback(payload);
    void ensurePhajaySocket().catch(() => undefined);

    return NextResponse.json({
      success: true,
      message: 'OK',
      data: record,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Invalid callback';
    console.error('[phajay/callback]', message);
    return NextResponse.json({ success: false, message }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: 'PhaJay payment callback endpoint. Use POST for webhooks.',
  });
}
