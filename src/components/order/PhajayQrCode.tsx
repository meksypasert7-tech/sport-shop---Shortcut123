'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { lo } from '@/lib/lao';

function PhajayQrCodeContent({
  value,
  size,
  className,
  alt,
}: {
  value: string;
  size: number;
  className: string;
  alt: string;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    QRCode.toDataURL(value, {
      width: size,
      margin: 1,
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
  }, [value, size]);

  if (error) {
    return (
      <div
        className={`flex items-center justify-center text-sm text-muted-foreground ${className}`}
        style={{ width: size, height: size }}
      >
        {lo.checkout.qrError}
      </div>
    );
  }

  if (!dataUrl) {
    return (
      <div
        className={`flex items-center justify-center text-sm text-muted-foreground ${className}`}
        style={{ width: size, height: size }}
      >
        {lo.checkout.qrLoading}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- data URL from qrcode
    <img src={dataUrl} alt={alt} width={size} height={size} className={className} />
  );
}

export function PhajayQrCode({
  value,
  size = 280,
  className = 'mx-auto border border-border bg-white p-3',
  alt = lo.checkout.qrAlt,
}: {
  value: string;
  size?: number;
  className?: string;
  alt?: string;
}) {
  return (
    <PhajayQrCodeContent
      key={`${value}-${size}`}
      value={value}
      size={size}
      className={className}
      alt={alt}
    />
  );
}
