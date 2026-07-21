import { NextResponse } from 'next/server';
import {
  ensurePhajaySocket,
  getPaymentStatus,
} from '@/lib/phajay-realtime';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const transactionId = searchParams.get('transactionId') ?? undefined;
  const orderId = searchParams.get('orderId') ?? undefined;

  if (!transactionId && !orderId) {
    return NextResponse.json(
      { success: false, message: 'transactionId or orderId required' },
      { status: 400 },
    );
  }

  try {
    await ensurePhajaySocket();
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Socket failed';
    console.error('[phajay/status]', message);
  }

  const record = getPaymentStatus({ transactionId, orderId });

  return NextResponse.json({
    success: true,
    data: record ?? {
      status: 'pending',
      transactionId: transactionId ?? '',
      orderId: orderId ?? undefined,
    },
  });
}
