'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PhajayQrCode } from '@/components/order/PhajayQrCode';
import { orderService } from '@/services/order.api';
import { lo } from '@/lib/lao';

const PAID = new Set(['verified', 'paid', 'approved', 'completed', 'success']);

type QrPayload = {
  orderId: number;
  amount: number;
  transactionId: string;
  qrCode: string;
  deepLink?: string;
  paymentStatus: string;
};

const inflight = new Map<number, Promise<QrPayload>>();

function cacheKey(orderId: number) {
  return `phajay_qr_${orderId}`;
}

function readCache(orderId: number): QrPayload | null {
  try {
    const raw = sessionStorage.getItem(cacheKey(orderId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as QrPayload & { savedAt?: number };
    if (!parsed?.qrCode) return null;
    // keep 15 minutes
    if (parsed.savedAt && Date.now() - parsed.savedAt > 15 * 60 * 1000) {
      sessionStorage.removeItem(cacheKey(orderId));
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(data: QrPayload) {
  try {
    sessionStorage.setItem(
      cacheKey(data.orderId),
      JSON.stringify({ ...data, savedAt: Date.now() }),
    );
  } catch {
    // ignore
  }
}

function generateOnce(orderId: number): Promise<QrPayload> {
  const existing = inflight.get(orderId);
  if (existing) return existing;

  const cached = readCache(orderId);
  if (cached) return Promise.resolve(cached);

  const promise = orderService
    .generatePaymentQr(orderId)
    .then((data) => {
      const payload: QrPayload = {
        orderId: data.orderId,
        amount: data.amount,
        transactionId: data.transactionId,
        qrCode: data.qrCode,
        deepLink: data.deepLink,
        paymentStatus: data.paymentStatus,
      };
      writeCache(payload);
      return payload;
    })
    .finally(() => {
      inflight.delete(orderId);
    });

  inflight.set(orderId, promise);
  return promise;
}

function CheckoutPhajayQrContent({
  amount,
  orderId,
  onPaid,
  useCache,
  onRetry,
  retryIn,
  onRateLimited,
}: {
  amount: number;
  orderId: number;
  onPaid?: () => void;
  useCache: boolean;
  onRetry: () => void;
  retryIn: number;
  onRateLimited: () => void;
}) {
  const cached = useCache ? readCache(orderId) : null;
  const onPaidRef = useRef(onPaid);

  useEffect(() => {
    onPaidRef.current = onPaid;
  }, [onPaid]);

  const [qrCode, setQrCode] = useState<string | null>(cached?.qrCode ?? null);
  const [transactionId, setTransactionId] = useState<string | null>(
    cached?.transactionId ?? null,
  );
  const [deepLink, setDeepLink] = useState<string | null>(cached?.deepLink ?? null);
  const [payAmount, setPayAmount] = useState(cached?.amount ?? amount);
  const [loading, setLoading] = useState(!cached);
  const [error, setError] = useState<string | null>(null);
  const [paid, setPaid] = useState(
    () => cached != null && PAID.has((cached.paymentStatus ?? '').toLowerCase()),
  );

  useEffect(() => {
    if (cached && paid) onPaidRef.current?.();
  }, [cached, paid]);

  useEffect(() => {
    if (cached) return;

    let cancelled = false;

    generateOnce(orderId)
      .then((data) => {
        if (cancelled) return;
        setQrCode(data.qrCode);
        setTransactionId(data.transactionId);
        setDeepLink(data.deepLink ?? null);
        setPayAmount(data.amount);
        if (PAID.has((data.paymentStatus ?? '').toLowerCase())) {
          setPaid(true);
          onPaidRef.current?.();
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : lo.checkout.qrError;
        const is429 = /429|TOO_MANY_REQUESTS|rate limit/i.test(message);
        setError(is429 ? lo.checkout.qrRateLimit : message);
        if (is429) onRateLimited();
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [orderId, cached, onRateLimited]);

  useEffect(() => {
    if (!qrCode || paid) return;

    let cancelled = false;
    let fired = false;

    const poll = async () => {
      try {
        const status = await orderService.getPaymentStatus(orderId);
        if (cancelled) return;
        if (PAID.has((status.paymentStatus ?? '').toLowerCase()) && !fired) {
          fired = true;
          setPaid(true);
          try {
            sessionStorage.removeItem(cacheKey(orderId));
          } catch {
            // ignore
          }
          onPaidRef.current?.();
        }
      } catch {
        // keep polling
      }
    };

    void poll();
    const id = window.setInterval(() => void poll(), 2500);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [qrCode, orderId, paid]);

  if (loading) {
    return (
      <div className="mx-auto flex h-70 w-70 items-center justify-center border border-border bg-secondary text-sm text-muted-foreground">
        {lo.checkout.qrLoading}
      </div>
    );
  }

  if (error || !qrCode) {
    return (
      <div className="mx-auto flex w-70 flex-col items-center gap-3 border border-border bg-secondary p-6 text-center">
        <p className="text-sm text-destructive">{error ?? lo.checkout.qrError}</p>
        <button
          type="button"
          disabled={retryIn > 0}
          onClick={onRetry}
          className="border border-border bg-background px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-secondary disabled:opacity-50"
        >
          {retryIn > 0 ? `${lo.checkout.qrRetry} (${retryIn}s)` : lo.checkout.qrRetry}
        </button>
      </div>
    );
  }

  if (paid) {
    return (
      <div className="mx-auto max-w-sm space-y-2 rounded border border-emerald-200 bg-emerald-50 p-6 text-center">
        <p className="font-display text-xl text-emerald-900">{lo.checkout.paymentSuccess}</p>
        <p className="text-sm text-emerald-800">{lo.checkout.realtimePaid}</p>
      </div>
    );
  }

  const isOnePayLink = Boolean(deepLink?.startsWith('onepay://'));
  const forceAmount = Number(process.env.NEXT_PUBLIC_PHAJAY_FORCE_AMOUNT);

  return (
    <div className="space-y-3 text-center">
      <PhajayQrCode value={qrCode} />
      <p className="text-sm font-medium text-accent-brand">{lo.checkout.waitingRealtime}</p>
      {transactionId && (
        <p className="text-xs text-muted-foreground">
          {lo.checkout.transactionId}: {transactionId}
        </p>
      )}
      {isOnePayLink && deepLink ? (
        <a
          href={deepLink}
          className="inline-block text-sm font-semibold text-accent-brand underline-offset-2 hover:underline"
        >
          {lo.checkout.openBankApp}
        </a>
      ) : null}
      {(Number.isFinite(forceAmount) && forceAmount > 0) || payAmount === 1 ? (
        <p className="mx-auto max-w-sm text-xs text-amber-800">{lo.checkout.testAmountNote}</p>
      ) : null}
    </div>
  );
}

export function CheckoutPhajayQr({
  amount,
  orderId,
  onPaid,
}: {
  amount: number;
  orderId: number;
  onPaid?: () => void;
}) {
  const [retryKey, setRetryKey] = useState(0);
  const [retryIn, setRetryIn] = useState(0);

  useEffect(() => {
    if (retryIn <= 0) return;
    const id = window.setInterval(() => {
      setRetryIn((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [retryIn]);

  const handleRetry = useCallback(() => {
    try {
      sessionStorage.removeItem(cacheKey(orderId));
    } catch {
      // ignore
    }
    inflight.delete(orderId);
    setRetryKey((k) => k + 1);
  }, [orderId]);

  const handleRateLimited = useCallback(() => setRetryIn(30), []);

  return (
    <CheckoutPhajayQrContent
      key={`${orderId}-${retryKey}`}
      amount={amount}
      orderId={orderId}
      onPaid={onPaid}
      useCache={retryKey === 0}
      onRetry={handleRetry}
      retryIn={retryIn}
      onRateLimited={handleRateLimited}
    />
  );
}
