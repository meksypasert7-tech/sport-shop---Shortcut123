import { io, type Socket } from 'socket.io-client';
import { getPhajaySecretKey } from '@/lib/phajay';

export interface PhajayPaymentEvent {
  message?: string;
  status?: string;
  transactionId?: string;
  txnAmount?: number | string;
  paymentMethod?: string;
  billNumber?: string;
  description?: string;
  tag1?: string;
  tag2?: string;
  tag3?: string;
  [key: string]: unknown;
}

export type PaymentWatchStatus = 'pending' | 'paid' | 'failed';

export interface PaymentWatchRecord {
  status: PaymentWatchStatus;
  orderId?: string;
  transactionId: string;
  paidAt?: string;
  payload?: PhajayPaymentEvent;
}

type GlobalPhajay = {
  socket?: Socket | null;
  connecting?: Promise<void> | null;
  byTxn: Map<string, PaymentWatchRecord>;
  byOrder: Map<string, PaymentWatchRecord>;
};

function store(): GlobalPhajay {
  const g = globalThis as typeof globalThis & { __phajayRealtime?: GlobalPhajay };
  if (!g.__phajayRealtime) {
    g.__phajayRealtime = {
      socket: null,
      connecting: null,
      byTxn: new Map(),
      byOrder: new Map(),
    };
  }
  return g.__phajayRealtime;
}

function isPaidStatus(status?: string): boolean {
  const s = (status ?? '').toUpperCase();
  return (
    s === 'PAYMENT_COMPLETED' ||
    s === 'COMPLETED' ||
    s === 'SUCCESS' ||
    s === 'PAID' ||
    s === 'SUCCESSFULLY'
  );
}

export function registerPendingPayment(transactionId: string, orderId?: string | number) {
  const s = store();
  const record: PaymentWatchRecord = {
    status: 'pending',
    transactionId,
    orderId: orderId != null ? String(orderId) : undefined,
  };
  s.byTxn.set(transactionId, record);
  if (record.orderId) s.byOrder.set(record.orderId, record);
}

export function markPaymentFromCallback(payload: PhajayPaymentEvent): PaymentWatchRecord | null {
  const txn =
    (payload.transactionId && String(payload.transactionId)) ||
    (payload.billNumber && String(payload.billNumber)) ||
    '';
  const orderId = payload.tag1 ? String(payload.tag1) : undefined;
  const paid = isPaidStatus(payload.status) || payload.message === 'SUCCESS';

  if (!txn && !orderId) return null;

  const s = store();
  const existing =
    (txn && s.byTxn.get(txn)) ||
    (orderId && s.byOrder.get(orderId)) ||
    undefined;

  const record: PaymentWatchRecord = {
    status: paid ? 'paid' : existing?.status ?? 'pending',
    transactionId: txn || existing?.transactionId || '',
    orderId: orderId || existing?.orderId,
    paidAt: paid ? new Date().toISOString() : existing?.paidAt,
    payload,
  };

  if (record.transactionId) s.byTxn.set(record.transactionId, record);
  if (record.orderId) s.byOrder.set(record.orderId, record);
  return record;
}

export function getPaymentStatus(params: {
  transactionId?: string;
  orderId?: string | number;
}): PaymentWatchRecord | null {
  const s = store();
  if (params.transactionId) {
    const byTxn = s.byTxn.get(params.transactionId);
    if (byTxn) return byTxn;
  }
  if (params.orderId != null) {
    return s.byOrder.get(String(params.orderId)) ?? null;
  }
  return null;
}

export async function ensurePhajaySocket(): Promise<void> {
  const s = store();
  if (s.socket?.connected) return;
  if (s.connecting) return s.connecting;

  const secretKey = getPhajaySecretKey();
  if (!secretKey) {
    throw new Error('PhaJay secret key missing for realtime subscription');
  }

  s.connecting = new Promise<void>((resolve, reject) => {
    try {
      const socket = io('https://payment-gateway.phajay.co/', {
        transports: ['websocket', 'polling'],
        reconnection: true,
        reconnectionAttempts: Infinity,
        timeout: 20000,
      });

      s.socket = socket;

      socket.on('connect', () => {
        console.info('[phajay] socket connected', socket.id);
        resolve();
      });

      const eventName = `join::${secretKey}`;
      socket.on(eventName, (data: PhajayPaymentEvent) => {
        console.info('[phajay] payment event', {
          status: data?.status,
          transactionId: data?.transactionId,
          tag1: data?.tag1,
        });
        markPaymentFromCallback(data);
      });

      socket.on('connect_error', (err) => {
        console.error('[phajay] socket connect_error', err.message);
        // Don't reject forever — allow retries; resolve so callers can still poll
        resolve();
      });

      socket.on('disconnect', (reason) => {
        console.warn('[phajay] socket disconnect', reason);
      });
    } catch (err) {
      s.connecting = null;
      reject(err);
    }
  }).finally(() => {
    // keep connecting promise resolved so reconnect uses socket directly
  });

  return s.connecting;
}
