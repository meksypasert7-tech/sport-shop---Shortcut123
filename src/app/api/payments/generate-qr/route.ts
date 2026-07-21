import { NextResponse } from 'next/server';
import { z } from 'zod';
import { generatePhajayQr, type PhajayBank } from '@/lib/phajay';
import {
  ensurePhajaySocket,
  registerPendingPayment,
} from '@/lib/phajay-realtime';

const bodySchema = z.object({
  amount: z.number().positive(),
  description: z.string().min(1).max(200).optional(),
  orderId: z.union([z.number(), z.string()]).optional(),
  bank: z
    .enum(['bcel', 'jdb', 'ldb', 'ib', 'stb', 'm-money'])
    .optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();
    const parsed = bodySchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: 'Invalid request', errors: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { amount, orderId, bank } = parsed.data;
    const description =
      parsed.data.description ??
      (orderId != null ? `Order ${orderId}` : 'Sport Shop Order');

    const result = await generatePhajayQr({
      amount,
      description,
      bank: bank as PhajayBank | undefined,
      tag1: orderId != null ? String(orderId) : undefined,
    });

    registerPendingPayment(result.transactionId, orderId);
    void ensurePhajaySocket().catch((err) => {
      console.error('[phajay/generate-qr] socket', err);
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate QR';
    console.error('[phajay/generate-qr]', message);
    return NextResponse.json({ success: false, message }, { status: 502 });
  }
}
