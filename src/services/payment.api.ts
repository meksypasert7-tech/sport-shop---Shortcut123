export interface PhajayQrData {
  message: string;
  transactionId: string;
  qrCode: string;
  link: string;
}

export interface GenerateQrResponse {
  success: boolean;
  message?: string;
  data?: PhajayQrData;
}

export async function generatePaymentQr(params: {
  amount: number;
  orderId?: number | string;
  description?: string;
  bank?: string;
}): Promise<PhajayQrData> {
  const res = await fetch('/api/payments/generate-qr', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  const json = (await res.json()) as GenerateQrResponse;
  if (!res.ok || !json.success || !json.data) {
    throw new Error(json.message || 'Failed to generate payment QR');
  }
  return json.data;
}
