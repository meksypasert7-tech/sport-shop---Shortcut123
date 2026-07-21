/**
 * PhaJay Payment Gateway helpers
 * Docs: https://payment-doc.lailaolab.com/v1/connect-payment-QR/generateQR
 * Keys: https://portal.phajay.co/la/private/key-management
 */

export type PhajayBank = 'bcel' | 'jdb' | 'ldb' | 'ib' | 'stb' | 'm-money';

const BANK_PATHS: Record<PhajayBank, string> = {
  bcel: 'generate-bcel-qr',
  jdb: 'generate-jdb-qr',
  ldb: 'generate-ldb-qr',
  ib: 'generate-ib-qr',
  stb: 'generate-stb-qr',
  'm-money': 'generate-m-money-qr',
};

const GATEWAY_BASE = 'https://payment-gateway.phajay.co/v1/api';

export interface GenerateQrInput {
  amount: number;
  description: string;
  tag1?: string;
  tag2?: string;
  tag3?: string;
  bank?: PhajayBank;
}

export interface GenerateQrResult {
  message: string;
  transactionId: string;
  qrCode: string;
  link: string;
}

export function getPhajayBank(): PhajayBank {
  const raw = (process.env.PHAJAY_BANK ?? 'bcel').toLowerCase().trim();
  if (raw in BANK_PATHS) return raw as PhajayBank;
  return 'bcel';
}

export function isPhajaySandbox(): boolean {
  return process.env.PHAJAY_SANDBOX === 'true';
}

function isUsableKey(value?: string | null): value is string {
  const key = value?.trim() ?? '';
  return key.length > 0 && !key.startsWith('your-');
}

/** Production uses secretKey; sandbox / pre-KYC uses public/test key. */
export function getPhajaySecretKey(): string {
  if (isPhajaySandbox()) {
    const candidates = [
      process.env.PHAJAY_PUBLIC_KEY,
      process.env.PHAJAY_DEV_KEY,
      process.env.PHAJAY_SECRET_KEY,
    ];
    return candidates.map((v) => v?.trim() ?? '').find(isUsableKey) ?? '';
  }

  const live = [
    process.env.PHAJAY_SECRET_KEY,
    process.env.PHAJAY_PUBLIC_KEY,
    process.env.PHAJAY_DEV_KEY,
  ];
  return live.map((v) => v?.trim() ?? '').find(isUsableKey) ?? '';
}

export function getPhajayGenerateUrl(bank: PhajayBank = getPhajayBank()): string {
  const path = BANK_PATHS[bank];
  if (isPhajaySandbox()) {
    return `${GATEWAY_BASE}/test/payment/${path}`;
  }
  return `${GATEWAY_BASE}/payment/${path}`;
}

/** BCEL rejects Lao/Thai characters in description. */
export function sanitizePhajayDescription(description: string, bank: PhajayBank): string {
  if (bank !== 'bcel') return description.slice(0, 100);
  const ascii = description.replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
  return (ascii || 'Sport Shop Order').slice(0, 100);
}

export async function generatePhajayQr(input: GenerateQrInput): Promise<GenerateQrResult> {
  const bank = input.bank ?? getPhajayBank();
  const secretKey = getPhajaySecretKey();

  if (!secretKey || secretKey.startsWith('your-')) {
    throw new Error(
      'PhaJay key missing. Set PHAJAY_SECRET_KEY (or PHAJAY_PUBLIC_KEY / PHAJAY_DEV_KEY for sandbox) from https://portal.phajay.co/la/private/key-management',
    );
  }

  const forced = Number(process.env.PHAJAY_FORCE_AMOUNT);
  const amount = Number.isFinite(forced) && forced > 0 ? forced : input.amount;

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error('Amount must be a positive number');
  }

  const url = getPhajayGenerateUrl(bank);
  const body = {
    amount: Math.round(amount),
    description: sanitizePhajayDescription(input.description, bank),
    ...(input.tag1 ? { tag1: input.tag1 } : {}),
    ...(input.tag2 ? { tag2: input.tag2 } : {}),
    ...(input.tag3 ? { tag3: input.tag3 } : {}),
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      secretKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const data = (await res.json().catch(() => null)) as
    | GenerateQrResult
    | { message?: string; error?: string }
    | null;

  if (!res.ok) {
    const msg =
      (data && 'message' in data && data.message) ||
      (data && 'error' in data && data.error) ||
      `PhaJay QR failed (${res.status})`;
    throw new Error(String(msg));
  }

  if (!data || !('qrCode' in data) || !data.qrCode) {
    throw new Error(
      (data && 'message' in data && data.message) || 'PhaJay returned no qrCode',
    );
  }

  return {
    message: data.message ?? 'SUCCESS',
    transactionId: data.transactionId,
    qrCode: data.qrCode,
    link: data.link ?? '',
  };
}
