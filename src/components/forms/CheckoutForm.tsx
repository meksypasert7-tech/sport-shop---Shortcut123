'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import {
  Controller,
  type Control,
  type FieldErrors,
  type FieldValues,
  type Path,
  type UseFormRegister,
  type UseFormSetValue,
  type UseFormWatch,
} from 'react-hook-form';
import {
  LAO_PROVINCES,
  SHIPPING_CARRIERS,
  type ShippingCarrierId,
} from '@/constants/laosAddress';
import { getBranchById, getBranches } from '@/constants/shippingBranches';
import { lo } from '@/lib/lao';

export type CheckoutShippingFields = {
  carrier: ShippingCarrierId;
  provinceId: string;
  branchId: string;
  addressDetail: string;
  address: string;
  city: string;
  postalCode?: string;
};

type Props<T extends FieldValues & CheckoutShippingFields> = {
  control: Control<T>;
  register: UseFormRegister<T>;
  setValue: UseFormSetValue<T>;
  watch: UseFormWatch<T>;
  errors: FieldErrors<CheckoutShippingFields>;
};

function composeAddress(parts: {
  detail: string;
  branchName: string;
  provinceName: string;
  carrierName: string;
}) {
  return [parts.detail, parts.branchName, parts.provinceName, parts.carrierName]
    .map((p) => p.trim())
    .filter(Boolean)
    .join(', ');
}

export default function CheckoutForm<T extends FieldValues & CheckoutShippingFields>({
  control,
  register,
  setValue,
  watch,
  errors,
}: Props<T>) {
  const provinceId = (watch('provinceId' as Path<T>) as string) ?? '';
  const branchId = (watch('branchId' as Path<T>) as string) ?? '';
  const addressDetail = (watch('addressDetail' as Path<T>) as string) ?? '';
  const carrier = ((watch('carrier' as Path<T>) as ShippingCarrierId) ?? 'hal') as ShippingCarrierId;

  const branches = useMemo(() => getBranches(carrier, provinceId || undefined), [carrier, provinceId]);

  const provinceName = LAO_PROVINCES.find((p) => p.id === provinceId)?.name ?? '';
  const branchName = getBranchById(branchId)?.name ?? '';
  const carrierMeta = SHIPPING_CARRIERS.find((c) => c.id === carrier);

  const syncComposed = (
    next: Partial<{
      provinceId: string;
      branchId: string;
      addressDetail: string;
      carrier: ShippingCarrierId;
    }>,
  ) => {
    const nextProvinceId = next.provinceId ?? provinceId;
    const nextBranchId = next.branchId ?? branchId;
    const nextDetail = next.addressDetail ?? addressDetail;
    const nextCarrier = next.carrier ?? carrier;

    const nextProvinceName =
      LAO_PROVINCES.find((p) => p.id === nextProvinceId)?.name ?? '';
    const nextBranchName = getBranchById(nextBranchId)?.name ?? '';
    const nextCarrierName =
      SHIPPING_CARRIERS.find((c) => c.id === nextCarrier)?.name ?? '';

    setValue(
      'address' as Path<T>,
      composeAddress({
        detail: nextDetail,
        branchName: nextBranchName,
        provinceName: nextProvinceName,
        carrierName: nextCarrierName,
      }) as T[Path<T>],
      { shouldValidate: true },
    );
    setValue(
      'city' as Path<T>,
      (nextBranchName || nextProvinceName) as T[Path<T>],
      { shouldValidate: true },
    );
  };

  return (
    <section className="border border-border p-6">
      <h2 className="mb-4 font-display text-xl">{lo.checkout.shippingAddress}</h2>

      <div className="mb-4 space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest">{lo.checkout.shippingCarrier}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {SHIPPING_CARRIERS.map((c) => (
            <label
              key={c.id}
              className={`flex cursor-pointer items-start gap-3 border p-3 transition-colors ${
                carrier === c.id
                  ? 'border-primary bg-secondary/40'
                  : 'border-border hover:border-primary'
              }`}
            >
              <input
                type="radio"
                value={c.id}
                {...register('carrier' as Path<T>, {
                  onChange: (e) => {
                    const value = e.target.value as ShippingCarrierId;
                    setValue('branchId' as Path<T>, '' as T[Path<T>]);
                    syncComposed({ carrier: value, branchId: '' });
                  },
                })}
                className="mt-1 accent-[oklch(0.62_0.24_25)]"
              />
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{c.name}</div>
                <div className="text-xs text-muted-foreground">{c.nameLo}</div>
                <Link
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs font-semibold text-accent-brand hover:underline"
                  onClick={(e) => e.stopPropagation()}
                >
                  {lo.checkout.openCarrier}
                </Link>
              </div>
            </label>
          ))}
        </div>
        {errors.carrier && (
          <span className="block text-xs text-destructive">{errors.carrier.message}</span>
        )}
      </div>

      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-widest">{lo.checkout.province}</span>
            <Controller
              name={'provinceId' as Path<T>}
              control={control}
              render={({ field }) => (
                <select
                  value={(field.value as string) ?? ''}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value);
                    setValue('branchId' as Path<T>, '' as T[Path<T>]);
                    syncComposed({ provinceId: value, branchId: '' });
                  }}
                  className="mt-1 w-full border border-border bg-background px-3 py-2"
                >
                  <option value="">{lo.checkout.selectProvince}</option>
                  {LAO_PROVINCES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              )}
            />
            {errors.provinceId && (
              <span className="mt-1 block text-xs text-destructive">{errors.provinceId.message}</span>
            )}
          </label>

          <label className="block">
            <span className="text-xs font-bold uppercase tracking-widest">{lo.checkout.branch}</span>
            <Controller
              name={'branchId' as Path<T>}
              control={control}
              render={({ field }) => (
                <select
                  value={(field.value as string) ?? ''}
                  disabled={!provinceId}
                  onChange={(e) => {
                    const value = e.target.value;
                    field.onChange(value);
                    syncComposed({ branchId: value });
                  }}
                  className="mt-1 w-full border border-border bg-background px-3 py-2 disabled:opacity-50"
                >
                  <option value="">{lo.checkout.selectBranch}</option>
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              )}
            />
            {errors.branchId && (
              <span className="mt-1 block text-xs text-destructive">{errors.branchId.message}</span>
            )}
            {provinceId && branches.length === 0 && (
              <span className="mt-1 block text-xs text-muted-foreground">
                {lo.checkout.noBranches}
              </span>
            )}
          </label>
        </div>

        <label className="block">
          <span className="text-xs font-bold uppercase tracking-widest">
            {lo.checkout.addressDetail}
          </span>
          <textarea
            rows={3}
            {...register('addressDetail' as Path<T>, {
              onChange: (e) => syncComposed({ addressDetail: e.target.value }),
            })}
            placeholder={lo.checkout.addressDetailHint}
            className="mt-1 w-full border border-border bg-background px-3 py-2"
          />
          {errors.addressDetail && (
            <span className="mt-1 block text-xs text-destructive">
              {errors.addressDetail.message}
            </span>
          )}
        </label>

        {(provinceName || branchName || addressDetail) && (
          <div className="border border-border bg-secondary/30 px-3 py-2 text-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              {lo.checkout.composedAddress}
            </p>
            <p className="mt-1">
              {composeAddress({
                detail: addressDetail,
                branchName,
                provinceName,
                carrierName: carrierMeta?.name ?? '',
              }) || lo.common.na}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
