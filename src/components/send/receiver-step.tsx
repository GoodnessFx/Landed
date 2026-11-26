'use client'

import type { Country } from '@/app/(frontend)/send/page'
import { ArrowLeft, ArrowRight, Building2, Info, UserRound } from 'lucide-react'

export function ReceiverStep({
  country,
  amountCny,
  setAmountCny,
  receiverFullName,
  setReceiverFullName,
  receiverEmail,
  setReceiverEmail,
  receiverBank,
  setReceiverBank,
  receiverAccountNumber,
  setReceiverAccountNumber,
  purpose,
  setPurpose,
  note,
  setNote,
  feeCny,
  totalToPayCny,
  payoutAmount,
  payoutCurrency,
  onBack,
  onNext,
}: {
  country: Country
  amountCny: string
  setAmountCny: (value: string) => void
  receiverFullName: string
  setReceiverFullName: (value: string) => void
  receiverEmail: string
  setReceiverEmail: (value: string) => void
  receiverBank: string
  setReceiverBank: (value: string) => void
  receiverAccountNumber: string
  setReceiverAccountNumber: (value: string) => void
  purpose: string
  setPurpose: (value: string) => void
  note: string
  setNote: (value: string) => void
  feeCny: number
  totalToPayCny: number
  payoutAmount: number
  payoutCurrency: string
  onBack: () => void
  onNext: () => void
}) {
  const inputClass =
    'h-13 w-full rounded-2xl border border-[#dedad1] bg-white px-4 text-[15px] font-medium text-[#111] outline-none transition placeholder:text-[#aaa59a] focus:border-[#b58b1f] focus:ring-3 focus:ring-[#f4c44e]/25'

  return (
    <form
      className="space-y-8"
      onSubmit={(event) => {
        event.preventDefault()
        onNext()
      }}
    >
      <div>
        <div className="mb-5 grid size-11 place-items-center rounded-2xl bg-[#fff4cc]">
          <UserRound className="size-5" />
        </div>
        <h2 className="text-3xl font-semibold tracking-[-0.045em]">Who are you sending to?</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#666660]">
          Add the amount and the receiver’s details. You’ll see the full quote before anything is
          created.
        </p>
      </div>

      <div className="rounded-[22px] border border-[#ead79b] bg-[#fff8df] p-5 sm:p-6">
        <label className="field-label" htmlFor="transfer-amount">
          Amount to send
        </label>
        <div className="mt-3 flex items-center gap-3">
          <input
            autoFocus
            className="money min-w-0 flex-1 bg-transparent text-4xl font-semibold tracking-[-0.045em] outline-none sm:text-5xl"
            id="transfer-amount"
            inputMode="decimal"
            max={country.maxAmountCny}
            min={country.minAmountCny}
            onChange={(event) => setAmountCny(event.target.value.replace(/[^0-9.]/g, ''))}
            placeholder="0"
            type="text"
            value={amountCny}
          />
          <span className="rounded-xl bg-white px-3 py-2 text-sm font-bold shadow-[0_1px_0_rgba(17,17,17,.06)]">
            CNY
          </span>
        </div>
        <p className="mt-3 text-xs text-[#786a45]">
          {country.minAmountCny.toLocaleString()}–{country.maxAmountCny.toLocaleString()} CNY ·{' '}
          {country.name}
        </p>
      </div>

      <div>
        <div className="mb-5 flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-[#f4f1ea]">
            <UserRound className="size-4" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">Receiver</h3>
            <p className="mt-0.5 text-xs text-[#666660]">
              Use the name shown on their bank account.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="receiver-name">
              Full name
            </label>
            <input
              autoComplete="off"
              className={`mt-2 ${inputClass}`}
              id="receiver-name"
              onChange={(event) => setReceiverFullName(event.target.value)}
              placeholder="Receiver’s full name"
              type="text"
              value={receiverFullName}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="field-label" htmlFor="receiver-email">
              Email address
            </label>
            <input
              autoComplete="off"
              className={`mt-2 ${inputClass}`}
              id="receiver-email"
              onChange={(event) => setReceiverEmail(event.target.value)}
              placeholder="name@example.com"
              type="email"
              value={receiverEmail}
            />
          </div>
        </div>
      </div>

      {country.payoutMethods.includes('bank') && (
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#f4f1ea]">
              <Building2 className="size-4" />
            </span>
            <div>
              <h3 className="text-sm font-semibold">Local bank account</h3>
              <p className="mt-0.5 text-xs text-[#666660]">
                The money is delivered in {country.currency}.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="field-label" htmlFor="receiver-bank">
                Bank name
              </label>
              <input
                autoComplete="off"
                className={`mt-2 ${inputClass}`}
                id="receiver-bank"
                onChange={(event) => setReceiverBank(event.target.value)}
                placeholder="e.g. Access Bank"
                type="text"
                value={receiverBank}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="receiver-account">
                Account number
              </label>
              <input
                autoComplete="off"
                className={`money mt-2 ${inputClass}`}
                id="receiver-account"
                inputMode="text"
                onChange={(event) =>
                  setReceiverAccountNumber(event.target.value.replace(/[^0-9A-Za-z]/g, ''))
                }
                placeholder="Account number or IBAN"
                type="text"
                value={receiverAccountNumber}
              />
            </div>
          </div>
        </div>
      )}

      <details className="group rounded-2xl border border-[#e6e2d9] bg-[#faf9f6] px-4">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-semibold">
          Add a purpose or note
          <span className="text-xs font-normal text-[#8a6a16] group-open:hidden">Optional</span>
          <span className="hidden text-xs text-[#666660] group-open:block">Done</span>
        </summary>
        <div className="grid gap-4 pb-4 sm:grid-cols-2">
          <div>
            <label className="field-label" htmlFor="transfer-purpose">
              Purpose
            </label>
            <select
              className={`mt-2 ${inputClass}`}
              id="transfer-purpose"
              onChange={(event) => setPurpose(event.target.value)}
              value={purpose}
            >
              <option value="family_support">Family support</option>
              <option value="education">Education</option>
              <option value="business_payment">Business payment</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor="transfer-note">
              Note to receiver
            </label>
            <input
              className={`mt-2 ${inputClass}`}
              id="transfer-note"
              maxLength={200}
              onChange={(event) => setNote(event.target.value)}
              placeholder="A short message"
              type="text"
              value={note}
            />
          </div>
        </div>
      </details>

      <div className="flex flex-col gap-4 rounded-[22px] bg-[#0c0c0c] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-xs text-white/60">Estimated receiver amount</p>
          <p
            className="money mt-1 text-3xl font-semibold tracking-[-0.04em] text-[#f4c44e]"
            dir="ltr"
          >
            {payoutAmount.toLocaleString()} {payoutCurrency}
          </p>
        </div>
        <div className="sm:text-end">
          <p className="text-xs text-white/60">You pay</p>
          <p className="money mt-1 text-lg font-semibold" dir="ltr">
            {totalToPayCny.toLocaleString()} CNY
          </p>
          <p className="mt-1 text-[11px] text-white/60">
            Includes {feeCny.toLocaleString()} CNY fee
          </p>
        </div>
      </div>

      <p className="flex items-start gap-2 text-xs leading-5 text-[#666660]">
        <Info className="mt-0.5 size-3.5 shrink-0" />
        This is a sandbox estimate. The final quote is confirmed before payment.
      </p>

      <div className="flex flex-col-reverse gap-3 border-t border-[#ece9e2] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#dedad1] px-5 text-sm font-semibold transition hover:bg-[#f7f5f0]"
          onClick={onBack}
          type="button"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>
        <button
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
          type="submit"
        >
          Review transfer
          <ArrowRight className="size-4" />
        </button>
      </div>
    </form>
  )
}
