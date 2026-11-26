'use client'

import type { Country } from '@/app/(frontend)/send/page'
import { ArrowRight, Check, LoaderCircle, LockKeyhole, Pencil, UserRound } from 'lucide-react'

export function ReviewStep({
  country,
  amountCny,
  feeCny,
  totalToPayCny,
  payoutAmount,
  payoutCurrency,
  receiverFullName,
  receiverEmail,
  receiverBank,
  receiverAccountNumber,
  purpose,
  note,
  isSubmitting,
  onEdit,
  onPay,
}: {
  country: Country
  amountCny: string
  feeCny: number
  totalToPayCny: number
  payoutAmount: number
  payoutCurrency: string
  receiverFullName: string
  receiverEmail: string
  receiverBank: string
  receiverAccountNumber: string
  purpose: string
  note: string
  isSubmitting: boolean
  onEdit: () => void
  onPay: (event: React.FormEvent) => void
}) {
  const purposeLabels: Record<string, string> = {
    family_support: 'Family support',
    education: 'Education',
    business_payment: 'Business payment',
    other: 'Other',
  }

  return (
    <form className="space-y-8" onSubmit={onPay}>
      <div>
        <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-[#fff4cc]">
          <Check className="size-5" />
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.045em]">One last look.</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#666660]">
          Check the receiver and the amount. You can go back and edit anything before creating the
          transfer.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-[22px] border border-[#e6e2d9] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Transfer</h3>
            <span className="rounded-full bg-[#f4f1ea] px-3 py-1 text-[11px] font-semibold text-[#666660]">
              {country.isoCode}
            </span>
          </div>
          <dl className="mt-6 space-y-4 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#666660]">Destination</dt>
              <dd className="font-semibold">{country.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#666660]">You send</dt>
              <dd className="money font-semibold" dir="ltr">
                {Number(amountCny).toLocaleString()} CNY
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#666660]">Landed fee</dt>
              <dd className="money font-medium" dir="ltr">
                {feeCny.toLocaleString()} CNY
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#ece9e2] pt-4">
              <dt className="font-semibold">Total to pay</dt>
              <dd className="money font-bold" dir="ltr">
                {totalToPayCny.toLocaleString()} CNY
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-[22px] border border-[#e6e2d9] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Receiver</h3>
            <UserRound className="size-4 text-[#8a6a16]" />
          </div>
          <div className="mt-6 space-y-4 text-sm">
            <div>
              <p className="text-xs text-[#666660]">Full name</p>
              <p className="mt-1 font-semibold">{receiverFullName}</p>
            </div>
            <div>
              <p className="text-xs text-[#666660]">Email</p>
              <p className="mt-1 break-all font-medium">{receiverEmail}</p>
            </div>
            {receiverBank && (
              <div>
                <p className="text-xs text-[#666660]">Bank account</p>
                <p className="mt-1 font-medium">{receiverBank}</p>
                <p className="money mt-0.5 text-xs text-[#666660]" dir="ltr">
                  {receiverAccountNumber}
                </p>
              </div>
            )}
            <div>
              <p className="text-xs text-[#666660]">Purpose</p>
              <p className="mt-1 font-medium">{purposeLabels[purpose] ?? purpose}</p>
            </div>
            {note && (
              <div>
                <p className="text-xs text-[#666660]">Note</p>
                <p className="mt-1 text-[#666660]">{note}</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="rounded-[22px] bg-[#f4c44e] p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-black/55">Estimated receiver amount</p>
            <p className="money mt-2 text-4xl font-semibold tracking-[-0.045em]" dir="ltr">
              {payoutAmount.toLocaleString()} {payoutCurrency}
            </p>
          </div>
          <p className="text-xs font-medium text-black/55">{country.name} · local payout</p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl bg-[#faf9f6] p-4">
        <LockKeyhole className="mt-0.5 size-4 shrink-0 text-[#8a6a16]" />
        <p className="text-xs leading-5 text-[#666660]">
          No wallet or deposit. This sandbox transfer creates a test record only; no real money will
          be charged.
        </p>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-[#ece9e2] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#dedad1] px-5 text-sm font-semibold transition hover:bg-[#f7f5f0] disabled:cursor-not-allowed disabled:opacity-50"
          disabled={isSubmitting}
          onClick={onEdit}
          type="button"
        >
          <Pencil className="size-4" />
          Edit details
        </button>
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <ArrowRight className="size-4" />
          )}
          {isSubmitting ? 'Creating transfer…' : 'Create sandbox transfer'}
        </button>
      </div>
    </form>
  )
}
