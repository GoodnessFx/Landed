'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, CircleHelp, LoaderCircle, LockKeyhole } from 'lucide-react'
import { useAuth } from '@/components/auth-provider'
import { createTransfer } from '@/app/(frontend)/actions/transfers'
import { CountryStep } from '@/components/send/country-step'
import { ReceiverStep } from '@/components/send/receiver-step'
import { ReviewStep } from '@/components/send/review-step'
import { PayStep } from '@/components/send/pay-step'
import { calculateTransferQuote } from '@/lib/quote'

export type Country = {
  id: string
  name: string
  isoCode: string
  currency: string
  payoutMethods: string[]
  minAmountCny: number
  maxAmountCny: number
  feePercent: number
  feeFlatCny: number
  rateMarginPercent: number
}

type Step = 'country' | 'receiver' | 'review' | 'pay'

const steps: { id: Step; label: string }[] = [
  { id: 'country', label: 'Destination' },
  { id: 'receiver', label: 'Details' },
  { id: 'review', label: 'Review' },
  { id: 'pay', label: 'Payment' },
]

export default function SendPage() {
  const { user, signIn, isLoading } = useAuth()
  const router = useRouter()
  const [countries, setCountries] = useState<Country[]>([])
  const [countriesLoading, setCountriesLoading] = useState(true)
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [step, setStep] = useState<Step>('country')
  const [country, setCountry] = useState<Country | null>(null)
  const [amountCny, setAmountCny] = useState('')
  const [receiverFullName, setReceiverFullName] = useState('')
  const [receiverEmail, setReceiverEmail] = useState('')
  const [receiverBank, setReceiverBank] = useState('')
  const [receiverAccountNumber, setReceiverAccountNumber] = useState('')
  const [purpose, setPurpose] = useState('family_support')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isLoading || !user) return

    let active = true
    setCountriesLoading(true)

    fetch('/api/countries')
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Unable to load destinations')
        return data
      })
      .then((data) => {
        if (active) setCountries(data.countries ?? [])
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Unable to load destinations')
      })
      .finally(() => {
        if (active) setCountriesLoading(false)
      })

    return () => {
      active = false
    }
  }, [isLoading, user])

  const quote = useMemo(
    () =>
      calculateTransferQuote({
        amountCny: Number(amountCny) || 0,
        feePercent: country?.feePercent,
        feeFlatCny: country?.feeFlatCny,
        rateMarginPercent: country?.rateMarginPercent,
      }),
    [country, amountCny],
  )
  const feeCny = quote.feeCny
  const totalToPayCny = quote.totalToPayCny
  const payoutAmount = quote.payoutAmount

  const handleCountrySelect = useCallback((nextCountry: Country) => {
    setCountry(nextCountry)
    setError('')
    setStep('receiver')
  }, [])

  const openSandbox = async () => {
    setAuthLoading(true)
    setAuthError('')
    try {
      let sandboxId = window.localStorage.getItem('landed-sandbox-id')
      if (!sandboxId) {
        sandboxId = window.crypto.randomUUID()
        window.localStorage.setItem('landed-sandbox-id', sandboxId)
      }
      await signIn(`sandbox-${sandboxId}@landed.example`, 'Founder sandbox', null)
    } catch {
      setAuthError('The sandbox could not be opened. Please try again.')
    } finally {
      setAuthLoading(false)
    }
  }

  const goToReview = () => {
    setError('')
    const amount = Number(amountCny)

    if (!country) {
      setError('Choose a destination first.')
      return
    }
    if (!Number.isFinite(amount) || amount < country.minAmountCny) {
      setError(`Enter at least ${country.minAmountCny} CNY.`)
      return
    }
    if (amount > country.maxAmountCny) {
      setError(`The maximum for this destination is ${country.maxAmountCny} CNY.`)
      return
    }
    if (receiverFullName.trim().length < 2) {
      setError('Enter the receiver’s full name.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(receiverEmail.trim())) {
      setError('Enter a valid receiver email.')
      return
    }
    if (country.payoutMethods.includes('bank')) {
      if (!receiverBank.trim()) {
        setError('Enter the receiver’s bank name.')
        return
      }
      if (!receiverAccountNumber.trim()) {
        setError('Enter the receiver’s account number.')
        return
      }
    }

    setStep('review')
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setError('')
    if (!country || !user || isSubmitting) return

    setIsSubmitting(true)
    try {
      const result = await createTransfer({
        countryId: country.id,
        amountCny: Number(amountCny),
        purpose,
        note: note || undefined,
        receiverFullName: receiverFullName.trim(),
        receiverEmail: receiverEmail.trim(),
        receiverBank: receiverBank.trim() || undefined,
        receiverAccountNumber: receiverAccountNumber.trim() || undefined,
      })

      if (result.error) {
        setError(result.error)
        return
      }

      if (result.transfer) {
        router.push(`/send/${result.transfer.reference}/pay`)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#0c0c0c] text-white">
        <div className="flex items-center gap-3 text-sm text-white/60">
          <LoaderCircle className="size-5 animate-spin text-[#f4c44e]" />
          Opening Landed…
        </div>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="soft-grid grid min-h-screen place-items-center bg-[#f4f1ea] px-5 py-16">
        <div className="w-full max-w-md rounded-[28px] border border-[#dfdbd2] bg-white p-7 sm:p-9">
          <Link
            className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-[-0.04em]"
            href="/"
          >
            <span className="grid size-9 place-items-center rounded-[11px] bg-[#f4c44e] font-black">
              L
            </span>
            Landed
          </Link>
          <div className="mt-10 grid size-12 place-items-center rounded-2xl bg-[#fff4cc]">
            <LockKeyhole className="size-5" />
          </div>
          <h1 className="mt-6 text-3xl font-semibold tracking-[-0.045em]">
            Your first transfer starts here.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#666660]">
            Open the founder sandbox to walk through the full send, payment, and receipt flow.
          </p>
          <button
            className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b] disabled:cursor-not-allowed disabled:opacity-60"
            disabled={authLoading}
            onClick={openSandbox}
            type="button"
          >
            {authLoading ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <ArrowRight className="size-4" />
            )}
            {authLoading ? 'Opening sandbox…' : 'Open founder sandbox'}
          </button>
          {authError && <p className="mt-3 text-sm text-[#b42318]">{authError}</p>}
          <p className="mt-4 text-center text-xs leading-5 text-[#666660]">
            Demo session only. No real money moves and no wallet is created.
          </p>
        </div>
      </main>
    )
  }

  const currentStepIndex = steps.findIndex((item) => item.id === step)

  return (
    <main className="min-h-screen bg-[#f4f1ea]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0c0c0c] text-white">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-[-0.04em]"
            href="/"
          >
            <span className="grid size-8 place-items-center rounded-[10px] bg-[#f4c44e] text-[17px] font-black text-[#111]">
              L
            </span>
            Landed
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link className="hidden text-white/55 transition hover:text-white sm:block" href="/">
              Home
            </Link>
            <Link className="text-white/70 transition hover:text-white" href="/history">
              History
            </Link>
            <span className="grid size-9 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-semibold">
              {(user.name || user.email).slice(0, 1).toUpperCase()}
            </span>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-[#8a6a16] uppercase">
              New transfer
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.045em]">
              Send money, made simple.
            </h1>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dcd6c8] bg-white px-3 py-1.5 text-xs font-semibold text-[#666660]">
            <span className="size-1.5 rounded-full bg-[#f4c44e]" />
            Sandbox preview
          </span>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[250px_1fr]">
          <aside className="sticky top-26 hidden overflow-hidden rounded-[24px] bg-[#0c0c0c] p-6 text-white lg:block">
            <p className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">
              Your progress
            </p>
            <ol className="mt-6 space-y-1">
              {steps.map((item, index) => {
                const isActive = item.id === step
                const isComplete = index < currentStepIndex
                return (
                  <li className="flex items-center gap-3 rounded-xl px-2 py-3" key={item.id}>
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        isActive
                          ? 'bg-[#f4c44e] text-[#111]'
                          : isComplete
                            ? 'bg-white text-[#111]'
                            : 'border border-white/15 text-white/60'
                      }`}
                    >
                      {isComplete ? <Check className="size-3.5" /> : index + 1}
                    </span>
                    <span className={isActive ? 'text-sm font-semibold' : 'text-sm text-white/60'}>
                      {item.label}
                    </span>
                  </li>
                )
              })}
            </ol>
            <div className="mt-8 border-t border-white/10 pt-6">
              <CircleHelp className="size-5 text-[#f4c44e]" />
              <p className="mt-3 text-sm font-semibold">A few details. Then you’re done.</p>
              <p className="mt-2 text-xs leading-5 text-white/60">
                You can review everything before creating the transfer. Nothing is charged in this
                preview.
              </p>
            </div>
          </aside>

          <section className="overflow-hidden rounded-[26px] border border-[#dfdbd2] bg-white">
            <div className="flex items-center gap-2 border-b border-[#ece9e2] px-5 py-5 sm:px-8">
              {steps.map((item, index) => {
                const isActive = item.id === step
                const isComplete = index < currentStepIndex
                return (
                  <div className="flex min-w-0 flex-1 items-center gap-2" key={item.id}>
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                        isActive
                          ? 'bg-[#f4c44e] text-[#111]'
                          : isComplete
                            ? 'bg-[#111] text-white'
                            : 'border border-[#dedad1] text-[#666660]'
                      }`}
                    >
                      {isComplete ? <Check className="size-3.5" /> : index + 1}
                    </span>
                    <span
                      className={`hidden truncate text-xs font-semibold sm:block ${
                        isActive ? 'text-[#111]' : 'text-[#666660]'
                      }`}
                    >
                      {item.label}
                    </span>
                    {index < steps.length - 1 && (
                      <span className="mx-auto h-px min-w-3 flex-1 bg-[#ece9e2]" />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="p-5 sm:p-8 lg:p-10">
              {error && step !== 'country' && (
                <div
                  className="mb-6 rounded-2xl border border-[#f1c7c2] bg-[#fff5f3] px-4 py-3 text-sm text-[#a12a20]"
                  role="alert"
                >
                  {error}
                </div>
              )}

              {step === 'country' && (
                <CountryStep
                  countries={countries}
                  error={error}
                  loading={countriesLoading}
                  onSelect={handleCountrySelect}
                />
              )}

              {step === 'receiver' && country && (
                <ReceiverStep
                  amountCny={amountCny}
                  country={country}
                  feeCny={feeCny}
                  note={note}
                  onBack={() => setStep('country')}
                  onNext={goToReview}
                  payoutAmount={payoutAmount}
                  payoutCurrency={country.currency}
                  purpose={purpose}
                  receiverAccountNumber={receiverAccountNumber}
                  receiverBank={receiverBank}
                  receiverEmail={receiverEmail}
                  receiverFullName={receiverFullName}
                  setAmountCny={setAmountCny}
                  setNote={setNote}
                  setPurpose={setPurpose}
                  setReceiverAccountNumber={setReceiverAccountNumber}
                  setReceiverBank={setReceiverBank}
                  setReceiverEmail={setReceiverEmail}
                  setReceiverFullName={setReceiverFullName}
                  totalToPayCny={totalToPayCny}
                />
              )}

              {step === 'review' && country && (
                <ReviewStep
                  amountCny={amountCny}
                  country={country}
                  feeCny={feeCny}
                  isSubmitting={isSubmitting}
                  note={note}
                  onEdit={() => setStep('receiver')}
                  onPay={handleSubmit}
                  payoutAmount={payoutAmount}
                  payoutCurrency={country.currency}
                  purpose={purpose}
                  receiverAccountNumber={receiverAccountNumber}
                  receiverBank={receiverBank}
                  receiverEmail={receiverEmail}
                  receiverFullName={receiverFullName}
                  totalToPayCny={totalToPayCny}
                />
              )}

              {step === 'pay' && <PayStep onDone={() => router.push('/history')} />}
            </div>
          </section>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#666660]">
          <LockKeyhole className="size-3.5" />
          Your details are only used for this transfer.
          <Link
            className="ml-2 inline-flex items-center gap-1 font-semibold text-[#111] hover:underline"
            href="/"
          >
            <ArrowLeft className="size-3" />
            Back home
          </Link>
        </div>
      </div>
    </main>
  )
}
