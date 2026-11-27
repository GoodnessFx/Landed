'use client'

import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clipboard,
  Copy,
  Globe2,
  Landmark,
  LoaderCircle,
  LockKeyhole,
  RefreshCw,
  Send,
  ShieldCheck,
} from 'lucide-react'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState, useTransition, type FormEvent } from 'react'
import { submitPaymentNotice } from '@/app/(frontend)/actions/receiving'
import { PublicShell } from '@/components/public-shell'
import { useLocale } from '@/components/locale-provider'
import type { Messages } from '@/i18n/config'
import type { ReceiveAccount } from '@/lib/receiving'
import {
  detectReceivingRegion,
  isReceiveAccountComplete,
  isReceivingRegion,
  RECEIVING_REGIONS,
  senderCurrencies,
  type ReceivingRegion,
} from '@/lib/receiving-regions'

type AccountField = { key: string; label: string; value: string; ltr?: boolean }

function accountFields(account: ReceiveAccount, t: Messages): AccountField[] {
  const fields: AccountField[] = [
    { key: 'beneficiaryName', label: t['bank.beneficiary'], value: account.beneficiaryName },
    { key: 'bankName', label: t['bank.name'], value: account.bankName },
    { key: 'bankAddress', label: t['bank.address'], value: account.bankAddress },
    {
      key: 'accountNumber',
      label: t['bank.accountNumber'],
      value: account.accountNumber,
      ltr: true,
    },
  ]
  if (account.iban) {
    fields.push({ key: 'iban', label: 'IBAN', value: account.iban, ltr: true })
  }
  if (account.routingNumber) {
    fields.push({
      key: 'routingNumber',
      label: `${t['bank.routing']} (ABA)`,
      value: account.routingNumber,
      ltr: true,
    })
  }
  if (account.sortCode) {
    fields.push({ key: 'sortCode', label: t['bank.sortCode'], value: account.sortCode, ltr: true })
  }
  if (account.swiftBic) {
    fields.push({ key: 'swiftBic', label: 'SWIFT / BIC', value: account.swiftBic, ltr: true })
  }
  if (account.accountType) {
    fields.push({ key: 'accountType', label: t['bank.accountType'], value: account.accountType })
  }
  return fields
}

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return
    } catch {
      // Fall back to a temporary selection when clipboard permission is unavailable.
    }
  }
  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  if (!copied) throw new Error('Copy failed')
}

function BankDetails({ account, t }: { account: ReceiveAccount; t: Messages }) {
  const [copied, setCopied] = useState<string | null>(null)
  const [copyError, setCopyError] = useState(false)
  const fields = useMemo(() => accountFields(account, t), [account, t])

  const handleCopy = async (key: string, value: string) => {
    setCopyError(false)
    try {
      await copyText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      setCopyError(true)
    }
  }

  const copyAll = async () => {
    const lines = fields.map((field) => `${field.label}: ${field.value}`)
    if (account.instructions) lines.push(account.instructions)
    await handleCopy('all', lines.join('\n'))
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-[#e2ded5] bg-white">
      <div className="flex flex-col gap-5 border-b border-[#ece9e2] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
            {t['receive.bankDetails']}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em]">
            {t[`region.${account.region}`]} · {account.currency}
          </h2>
        </div>
        <button
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
          onClick={copyAll}
          type="button"
        >
          {copied === 'all' ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied === 'all' ? t['bank.copied'] : t['bank.copyAll']}
        </button>
      </div>
      <dl className="divide-y divide-[#ece9e2] px-6 sm:px-8">
        {fields.map((field) => (
          <div className="flex items-center gap-4 py-4" key={field.key}>
            <dt className="w-32 shrink-0 text-xs font-medium text-[#666660] sm:w-40">
              {field.label}
            </dt>
            <dd
              className="money min-w-0 flex-1 whitespace-pre-wrap break-words text-sm font-semibold"
              dir={field.ltr ? 'ltr' : 'auto'}
            >
              {field.value}
            </dd>
            <button
              aria-label={`${t['bank.copy']} ${field.label}`}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-[#e2ded5] text-[#666660] transition hover:border-[#c9a231] hover:bg-[#fff7dc] hover:text-[#111]"
              onClick={() => handleCopy(field.key, field.value)}
              type="button"
            >
              {copied === field.key ? (
                <Check className="size-4 text-[#8a6a16]" />
              ) : (
                <Clipboard className="size-4" />
              )}
            </button>
          </div>
        ))}
      </dl>
      {account.instructions && (
        <div className="border-t border-[#ece9e2] bg-[#faf9f6] px-6 py-5 text-sm leading-6 text-[#666660] sm:px-8">
          {account.instructions}
        </div>
      )}
      <p className="px-6 pb-6 text-xs leading-5 text-[#777770] sm:px-8" role="status">
        {copyError ? t['bank.copyError'] : copied ? t['bank.copied'] : t['bank.copyHint']}
      </p>
    </div>
  )
}

function PaymentNoticeForm({
  account,
  region,
  t,
}: {
  account: ReceiveAccount
  region: ReceivingRegion
  t: Messages
}) {
  const [isPending, startTransition] = useTransition()
  const [senderName, setSenderName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [senderCountry, setSenderCountry] = useState('')
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<string>(account.currency)
  const [paidAt, setPaidAt] = useState('')
  const [bankReference, setBankReference] = useState('')
  const [note, setNote] = useState('')
  const [consent, setConsent] = useState(false)
  const [website, setWebsite] = useState('')
  const [reference, setReference] = useState<string | null>(null)
  const [errors, setErrors] = useState<string[]>([])
  const [submitError, setSubmitError] = useState('')
  const [draftReady, setDraftReady] = useState(false)
  const draftKey = `landed-receive-draft:${account.id}`
  const currencyOptions = useMemo(() => {
    const options = senderCurrencies(region)
    if (region === 'swift' && !options.includes(account.currency)) {
      return [account.currency, ...options]
    }
    return options
  }, [account.currency, region])

  useEffect(() => {
    const today = new Date()
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset())
    const defaultDate = today.toISOString().slice(0, 10)

    try {
      const saved = sessionStorage.getItem(draftKey)
      if (saved) {
        const draft = JSON.parse(saved)
        setSenderName(typeof draft.senderName === 'string' ? draft.senderName : '')
        setSenderEmail(typeof draft.senderEmail === 'string' ? draft.senderEmail : '')
        setSenderCountry(typeof draft.senderCountry === 'string' ? draft.senderCountry : '')
        setAmount(typeof draft.amount === 'string' ? draft.amount : '')
        setCurrency(
          typeof draft.currency === 'string' && currencyOptions.includes(draft.currency)
            ? draft.currency
            : account.currency,
        )
        setPaidAt(typeof draft.paidAt === 'string' && draft.paidAt ? draft.paidAt : defaultDate)
        setBankReference(typeof draft.bankReference === 'string' ? draft.bankReference : '')
        setNote(typeof draft.note === 'string' ? draft.note : '')
        setConsent(draft.consent === true)
      } else {
        setPaidAt(defaultDate)
      }
    } catch {
      setPaidAt(defaultDate)
    } finally {
      setDraftReady(true)
    }
  }, [account.currency, currencyOptions, draftKey])

  useEffect(() => {
    if (!draftReady) return
    try {
      sessionStorage.setItem(
        draftKey,
        JSON.stringify({
          senderName,
          senderEmail,
          senderCountry,
          amount,
          currency,
          paidAt,
          bankReference,
          note,
          consent,
        }),
      )
    } catch {
      // The form still works when browser storage is unavailable.
    }
  }, [
    amount,
    bankReference,
    consent,
    currency,
    draftKey,
    draftReady,
    note,
    paidAt,
    senderCountry,
    senderEmail,
    senderName,
  ])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrors([])
    setSubmitError('')
    startTransition(async () => {
      try {
        const result = await submitPaymentNotice({
          region,
          receiveAccountId: account.id,
          senderName,
          senderEmail,
          senderCountry,
          amount: Number(amount),
          currency,
          paidAt: new Date(`${paidAt}T12:00:00`).toISOString(),
          bankReference,
          note,
          consent,
          website,
        })
        if (result.ok) {
          try {
            sessionStorage.removeItem(draftKey)
          } catch {
            // Ignore storage failures after a successful submission.
          }
          if (result.reference) setReference(result.reference)
          return
        }
        if (result.error === 'validation') {
          setErrors(result.errors)
          return
        }
        setSubmitError(t[`notice.error.${result.error}`] ?? t['notice.error.submitFailed'])
      } catch {
        setSubmitError(t['notice.error.submitFailed'])
      }
    })
  }

  if (reference) {
    return (
      <div className="rounded-[28px] border border-[#e5d395] bg-[#fff8df] p-7 sm:p-9" role="status">
        <span className="grid size-12 place-items-center rounded-2xl bg-[#f4c44e]">
          <CheckCircle2 className="size-6" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">
          {t['notice.successTitle']}
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#666660]">{t['notice.successBody']}</p>
        <div className="mt-6 rounded-2xl border border-[#e5d395] bg-white/70 p-4">
          <p className="text-xs text-[#666660]">{t['notice.reference']}</p>
          <p className="money mt-1 text-xl font-bold" dir="ltr">
            {reference}
          </p>
        </div>
        <p className="mt-4 text-xs leading-5 text-[#786a45]">{t['notice.unverified']}</p>
        <button
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-[#c9b76d] px-5 text-sm font-semibold"
          onClick={() => {
            setReference(null)
            setAmount('')
            setBankReference('')
            setNote('')
            setConsent(false)
          }}
          type="button"
        >
          {t['notice.another']}
        </button>
      </div>
    )
  }

  const inputClass =
    'mt-2 h-12 w-full rounded-xl border border-[#dedad1] bg-white px-4 text-sm outline-none transition focus:border-[#b58b1f] focus:ring-3 focus:ring-[#f4c44e]/25'

  return (
    <form
      className="relative rounded-[28px] border border-[#e2ded5] bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div className="flex items-start gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#fff4cc]">
          <Send className="size-5" />
        </span>
        <div>
          <h2 className="text-xl font-semibold tracking-[-0.03em]">{t['notice.title']}</h2>
          <p className="mt-1 text-xs leading-5 text-[#666660]">{t['notice.intro']}</p>
          <p className="mt-2 text-[11px] leading-5 text-[#777770]">{t['notice.resumeHint']}</p>
        </div>
      </div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="field-label">{t['notice.name']}</span>
          <input
            autoComplete="name"
            className={inputClass}
            maxLength={200}
            minLength={2}
            onChange={(event) => setSenderName(event.target.value)}
            required
            value={senderName}
          />
        </label>
        <label className="block">
          <span className="field-label">{t['notice.email']}</span>
          <input
            autoComplete="email"
            className={inputClass}
            maxLength={320}
            onChange={(event) => setSenderEmail(event.target.value)}
            required
            type="email"
            value={senderEmail}
          />
        </label>
        <label className="block">
          <span className="field-label">{t['notice.country']}</span>
          <input
            autoComplete="country"
            className={`${inputClass} uppercase`}
            maxLength={2}
            minLength={2}
            onChange={(event) => setSenderCountry(event.target.value.toUpperCase())}
            pattern="[A-Za-z]{2}"
            placeholder="CN"
            required
            value={senderCountry}
          />
          <span className="mt-1 block text-[11px] text-[#777770]">{t['notice.countryHint']}</span>
        </label>
        <label className="block">
          <span className="field-label">{t['notice.amount']}</span>
          <input
            className={inputClass}
            inputMode="decimal"
            max="1000000000"
            min="0.01"
            onChange={(event) => setAmount(event.target.value)}
            required
            step="0.01"
            type="number"
            value={amount}
          />
        </label>
        <label className="block">
          <span className="field-label">{t['notice.currency']}</span>
          <select
            className={inputClass}
            onChange={(event) => setCurrency(event.target.value)}
            required
            value={currency}
          >
            {currencyOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="field-label">{t['notice.date']}</span>
          <input
            className={inputClass}
            onChange={(event) => setPaidAt(event.target.value)}
            required
            type="date"
            value={paidAt}
          />
        </label>
        <label className="block">
          <span className="field-label">{t['notice.bankReference']}</span>
          <input
            className={inputClass}
            maxLength={100}
            onChange={(event) => setBankReference(event.target.value)}
            value={bankReference}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="field-label">{t['notice.note']}</span>
          <textarea
            className={`${inputClass} h-auto min-h-24 resize-y py-3`}
            maxLength={500}
            onChange={(event) => setNote(event.target.value)}
            value={note}
          />
        </label>
      </div>
      <label
        className="pointer-events-none absolute start-0 top-0 size-px overflow-hidden opacity-0"
        aria-hidden="true"
      >
        Website
        <input
          autoComplete="off"
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          value={website}
        />
      </label>
      <label className="mt-6 flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#666660]">
        <input
          className="mt-0.5 size-4 shrink-0 accent-[#111]"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          required
          type="checkbox"
        />
        <span>{t['notice.consent']}</span>
      </label>
      {(errors.length > 0 || submitError) && (
        <div
          className="mt-5 rounded-xl border border-[#f1c7c2] bg-[#fff5f3] px-4 py-3"
          role="alert"
        >
          <p className="text-sm text-[#a12a20]">
            {submitError || errors.map((error) => t[`notice.error.${error}`]).join(' ')}
          </p>
        </div>
      )}
      <button
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b] disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? <LoaderCircle className="size-4 animate-spin" /> : <Send className="size-4" />}
        {isPending ? t['notice.submitting'] : t['notice.submit']}
      </button>
      <p className="mt-3 text-center text-[11px] leading-5 text-[#777770]">{t['notice.privacy']}</p>
    </form>
  )
}

export function ReceivePage() {
  const { messages: t } = useLocale()
  const [region, setRegion] = useState<ReceivingRegion>('china')
  const [accounts, setAccounts] = useState<ReceiveAccount[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('region')
    if (isReceivingRegion(requested)) {
      setRegion(requested)
      try {
        sessionStorage.setItem('landed-receive-region', requested)
      } catch {
        // Region selection still works when browser storage is unavailable.
      }
      return
    }
    try {
      const saved = sessionStorage.getItem('landed-receive-region')
      if (isReceivingRegion(saved)) {
        setRegion(saved)
        return
      }
    } catch {
      // Fall through to device-region detection.
    }
    try {
      setRegion(detectReceivingRegion(Intl.DateTimeFormat().resolvedOptions().timeZone))
    } catch {
      setRegion('china')
    }
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setLoadError(false)
    fetch('/api/receive-accounts', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Unavailable')
        return response.json()
      })
      .then((data: { accounts?: ReceiveAccount[] }) => {
        if (!active) return
        setAccounts(
          Array.isArray(data.accounts)
            ? data.accounts.filter(
                (account) => account && isReceivingRegion(account.region) && account.currency,
              )
            : [],
        )
      })
      .catch(() => {
        if (active) {
          setAccounts([])
          setLoadError(true)
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [reloadKey])

  const selectedAccount = accounts.find((account) => account.region === region)
  const accountReady = Boolean(selectedAccount && isReceiveAccountComplete(selectedAccount))
  const regionName = t[`region.${region}`]

  const selectRegion = useCallback((nextRegion: ReceivingRegion) => {
    setRegion(nextRegion)
    try {
      sessionStorage.setItem('landed-receive-region', nextRegion)
    } catch {
      // Region selection still works when browser storage is unavailable.
    }
  }, [])

  return (
    <PublicShell>
      <main>
        <section className="surface-grid relative overflow-hidden bg-[#0c0c0c] text-white">
          <div className="pointer-events-none absolute -end-24 top-16 size-80 rounded-full bg-[#f4c44e]/10 blur-3xl" />
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-20">
            <div className="min-w-0">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/75">
                <Globe2 className="size-3.5 text-[#f4c44e]" />
                {t['receive.kicker']}
              </div>
              <h1 className="max-w-3xl text-[44px] leading-[1.02] font-semibold tracking-[-0.05em] text-balance sm:text-6xl">
                {t['receive.title']}
              </h1>
              <p className="mt-6 max-w-xl text-[17px] leading-7 text-white/62">
                {t['receive.body']}
              </p>
              <a
                className="mt-8 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#f4c44e] px-6 text-sm font-semibold text-[#111] transition hover:bg-[#ffda75]"
                href="#regions"
              >
                {t['receive.chooseRegion']}
                <ArrowRight className="size-4" />
              </a>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
                <span className="inline-flex items-center gap-2">
                  <Landmark className="size-3.5 text-[#f4c44e]" />
                  {t['receive.bankOnly']}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-[#f4c44e]" />
                  {t['receive.manualVerification']}
                </span>
              </div>
            </div>
            <div className="relative min-w-0 rounded-[28px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#f4c44e] uppercase">
                {t['receive.processTitle']}
              </p>
              <div className="mt-7 space-y-6">
                {[
                  ['01', t['steps.1.title'], t['steps.1.body']],
                  ['02', t['steps.2.title'], t['steps.2.body']],
                  ['03', t['steps.3.title'], t['steps.3.body']],
                ].map(([number, title, body]) => (
                  <div className="flex gap-4" key={number}>
                    <span className="money grid size-9 shrink-0 place-items-center rounded-full border border-[#f4c44e]/40 text-xs font-bold text-[#f4c44e]">
                      {number}
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold">{title}</h2>
                      <p className="mt-1 text-xs leading-5 text-white/55">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f4f1ea] px-5 py-16 sm:px-8 sm:py-20" id="regions">
          <div className="mx-auto max-w-[1240px]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#8a6a16] uppercase">
                {t['receive.regionsKicker']}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] text-balance sm:text-4xl">
                {t['receive.regionsTitle']}
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#666660]">{t['receive.regionsBody']}</p>
            </div>
            {loadError && (
              <div
                className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#f1c7c2] bg-[#fff5f3] p-5 sm:flex-row sm:items-center sm:justify-between"
                role="alert"
              >
                <p className="text-sm text-[#a12a20]">{t['receive.loadError']}</p>
                <button
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[#e4b6af] px-4 text-xs font-semibold text-[#a12a20]"
                  onClick={() => setReloadKey((key) => key + 1)}
                  type="button"
                >
                  <RefreshCw className="size-3.5" />
                  {t['receive.retry']}
                </button>
              </div>
            )}
            {!loading && !loadError && accounts.length === 0 && (
              <div className="mt-8 rounded-2xl border border-[#e5d395] bg-[#fff8df] p-5 text-sm leading-6 text-[#786a45]">
                {t['receive.setupUnavailable']}
              </div>
            )}
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {RECEIVING_REGIONS.map((item) => {
                const account = accounts.find((candidate) => candidate.region === item.id)
                const available = Boolean(account && isReceiveAccountComplete(account))
                const selected = region === item.id
                return (
                  <button
                    aria-pressed={selected}
                    className={`min-w-0 rounded-[22px] border p-5 text-start transition ${
                      selected
                        ? 'border-[#111] bg-[#111] text-white'
                        : 'border-[#dfdbd2] bg-white text-[#111] hover:border-[#bcb6a9]'
                    }`}
                    key={item.id}
                    onClick={() => selectRegion(item.id)}
                    type="button"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`grid size-10 place-items-center rounded-xl text-xs font-bold ${
                          selected ? 'bg-[#f4c44e] text-[#111]' : 'bg-[#fff4cc] text-[#111]'
                        }`}
                      >
                        {item.countryCode}
                      </span>
                      {loading ? (
                        <LoaderCircle className="size-4 animate-spin opacity-50" />
                      ) : available ? (
                        <Check className="size-4 text-[#8a6a16]" />
                      ) : (
                        <span
                          className={`size-2 rounded-full ${selected ? 'bg-white/30' : 'bg-[#c8c3b8]'}`}
                        />
                      )}
                    </div>
                    <h3 className="mt-5 font-semibold">{t[item.nameKey]}</h3>
                    <p className={`mt-1 text-xs ${selected ? 'text-white/55' : 'text-[#777770]'}`}>
                      {item.id === 'sweden'
                        ? 'SEPA · EUR / SEK'
                        : item.id === 'swift'
                          ? 'SWIFT · CHF / IRR / RUB'
                          : item.currency}
                    </p>
                    <p
                      className={`mt-3 text-xs leading-5 ${selected ? 'text-white/60' : 'text-[#666660]'}`}
                    >
                      {t[item.descriptionKey]}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-8 sm:py-20" id="receive-details">
          <div className="mx-auto grid max-w-[1240px] items-start gap-6 lg:grid-cols-[1.05fr_.95fr]">
            <div className="min-w-0">
              <div className="mb-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
                    {t['receive.selectedRegion']}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em]">{regionName}</h2>
                </div>
                <span className="rounded-full bg-[#f4f1ea] px-3 py-1 text-xs font-semibold">
                  {selectedAccount?.currency ??
                    (region === 'sweden'
                      ? 'EUR'
                      : RECEIVING_REGIONS.find((item) => item.id === region)?.currency)}
                </span>
              </div>
              {loading ? (
                <div className="rounded-[28px] border border-[#e2ded5] bg-white p-8" role="status">
                  <LoaderCircle className="size-6 animate-spin text-[#8a6a16]" />
                  <p className="mt-5 text-sm text-[#666660]">{t['receive.loading']}</p>
                  <div className="mt-7 space-y-4">
                    {[1, 2, 3, 4].map((item) => (
                      <div className="h-10 animate-pulse rounded-xl bg-[#f4f1ea]" key={item} />
                    ))}
                  </div>
                </div>
              ) : selectedAccount && accountReady ? (
                <BankDetails account={selectedAccount} t={t} />
              ) : (
                <div className="rounded-[28px] border border-[#e2ded5] bg-[#faf9f6] p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#fff4cc]">
                    <Building2 className="size-6" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">
                    {selectedAccount ? t['receive.incompleteTitle'] : t['receive.unavailableTitle']}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-[#666660]">
                    {selectedAccount ? t['receive.incompleteBody'] : t['receive.unavailableBody']}
                  </p>
                  <p className="mt-4 text-xs leading-5 text-[#777770]">{t['receive.doNotSend']}</p>
                </div>
              )}
              {region === 'china' && selectedAccount && accountReady && (
                <div className="mt-4 rounded-2xl border border-[#e5d395] bg-[#fff8df] p-5 text-xs leading-5 text-[#786a45]">
                  {t['receive.chinaNote']}
                </div>
              )}
              {region === 'swift' && selectedAccount && accountReady && (
                <div className="mt-4 rounded-2xl border border-[#e5d395] bg-[#fff8df] p-5 text-xs leading-5 text-[#786a45]">
                  {t['receive.swiftNote']}
                </div>
              )}
            </div>
            <div className="min-w-0">
              {loading ? (
                <div className="h-96 animate-pulse rounded-[28px] bg-[#f4f1ea]" />
              ) : selectedAccount && accountReady ? (
                <PaymentNoticeForm
                  account={selectedAccount}
                  key={selectedAccount.id}
                  region={region}
                  t={t}
                />
              ) : (
                <div className="rounded-[28px] border border-[#e2ded5] bg-[#faf9f6] p-8">
                  <LockKeyhole className="size-6 text-[#8a6a16]" />
                  <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em]">
                    {t['receive.noticeUnavailableTitle']}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#666660]">
                    {t['receive.noticeUnavailableBody']}
                  </p>
                </div>
              )}
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-[#f4f1ea] p-5">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-[#8a6a16]" />
                <p className="text-xs leading-5 text-[#666660]">{t['receive.security']}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e6e3dc] bg-[#faf9f6] px-5 py-16 sm:px-8" id="help">
          <div className="mx-auto max-w-[900px]">
            <h2 className="text-3xl font-semibold tracking-[-0.04em]">{t['faq.title']}</h2>
            <div className="mt-8 border-t border-[#dcd8cf]">
              {[1, 2, 3, 4].map((number) => (
                <details className="group border-b border-[#dcd8cf]" key={number}>
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 text-start text-sm font-semibold">
                    {t[`faq.${number}.q`]}
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-[#dcd8cf] text-lg leading-none transition group-open:rotate-45 group-open:bg-[#f4c44e]">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-5 text-sm leading-6 text-[#666660]">
                    {t[`faq.${number}.a`]}
                  </p>
                </details>
              ))}
            </div>
            <Link
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold underline decoration-[#f4c44e] decoration-2 underline-offset-4"
              href="/"
            >
              {t['notFound.home']}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
    </PublicShell>
  )
}
