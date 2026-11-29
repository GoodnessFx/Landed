'use client'

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Clipboard,
  Clock3,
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
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState, useTransition, type FormEvent } from 'react'
import { submitPaymentNotice } from '@/app/(frontend)/actions/receiving'
import { useLocale } from '@/components/locale-provider'
import { PublicShell } from '@/components/public-shell'
import type { Messages } from '@/i18n/config'
import type { ReceiveAccount } from '@/lib/receiving'
import {
  detectReceivingRegion,
  isReceiveAccountComplete,
  isReceivingRegion,
  RECEIVING_REGIONS,
  senderCurrencies,
  TRANSFER_PROVIDERS,
  type ReceivingRegion,
} from '@/lib/receiving-regions'

type AccountField = { key: string; label: string; value: string; ltr?: boolean }

function accountFields(account: ReceiveAccount, t: Messages): AccountField[] {
  const fields: AccountField[] = [
    { key: 'beneficiaryName', label: t['bank.beneficiary'], value: account.beneficiaryName },
    { key: 'bankName', label: t['bank.name'], value: account.bankName },
    { key: 'bankAddress', label: t['bank.address'], value: account.bankAddress },
  ]
  if (account.accountNumber) {
    fields.push({
      key: 'accountNumber',
      label: t['bank.accountNumber'],
      value: account.accountNumber,
      ltr: true,
    })
  }
  if (account.bankCode) {
    fields.push({ key: 'bankCode', label: t['bank.bankCode'], value: account.bankCode, ltr: true })
  }
  if (account.branchCode) {
    fields.push({
      key: 'branchCode',
      label: t['bank.branchCode'],
      value: account.branchCode,
      ltr: true,
    })
  }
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
    <div className="overflow-hidden rounded-[24px] border border-[#e2ded5] bg-white">
      <div className="flex flex-col gap-4 border-b border-[#ece9e2] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
            {t['receive.bankDetails']}
          </p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.035em]">
            {t[RECEIVING_REGIONS.find((item) => item.id === account.region)?.nameKey ?? '']} ·{' '}
            {account.currency}
          </h2>
        </div>
        <button
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[#111] px-4 text-xs font-semibold text-white transition hover:bg-[#2b2b2b]"
          onClick={copyAll}
          type="button"
        >
          {copied === 'all' ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied === 'all' ? t['bank.copied'] : t['bank.copyAll']}
        </button>
      </div>
      <dl className="divide-y divide-[#ece9e2] px-5 sm:px-6">
        {fields.map((field) => (
          <div className="flex items-center gap-3 py-3.5" key={field.key}>
            <dt className="w-28 shrink-0 text-[11px] font-medium text-[#666660] sm:w-36">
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
              className="grid size-8 shrink-0 place-items-center rounded-full border border-[#e2ded5] text-[#666660] transition hover:border-[#c9a231] hover:bg-[#fff7dc] hover:text-[#111]"
              onClick={() => handleCopy(field.key, field.value)}
              type="button"
            >
              {copied === field.key ? (
                <Check className="size-3.5 text-[#8a6a16]" />
              ) : (
                <Clipboard className="size-3.5" />
              )}
            </button>
          </div>
        ))}
      </dl>
      {account.instructions && (
        <div className="border-t border-[#ece9e2] bg-[#faf9f6] px-5 py-4 text-xs leading-5 text-[#666660] sm:px-6">
          {account.instructions}
        </div>
      )}
      <p className="px-5 pb-5 text-[11px] leading-5 text-[#777770] sm:px-6" role="status">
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
  const router = useRouter()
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
            if (result.reference) sessionStorage.setItem('landed-last-reference', result.reference)
          } catch {
            // Ignore storage failures after a successful submission.
          }
          router.push('/receive/sent')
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

  const inputClass =
    'mt-2 h-11 w-full rounded-xl border border-[#dedad1] bg-white px-3.5 text-sm outline-none transition focus:border-[#b58b1f] focus:ring-3 focus:ring-[#f4c44e]/25'

  return (
    <form
      className="rounded-[24px] border border-[#e2ded5] bg-white p-5 sm:p-6"
      onSubmit={handleSubmit}
    >
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#fff4cc]">
          <Send className="size-4.5" />
        </span>
        <div>
          <h2 className="text-lg font-semibold tracking-[-0.03em]">{t['notice.title']}</h2>
          <p className="mt-1 text-xs leading-5 text-[#666660]">{t['notice.intro']}</p>
          <p className="mt-1.5 text-[11px] leading-5 text-[#777770]">{t['notice.resumeHint']}</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
            className={`${inputClass} h-auto min-h-20 resize-y py-3`}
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
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#666660]">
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
        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b] disabled:cursor-not-allowed disabled:opacity-60"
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

function DetailsUnavailable({ account, t }: { account: ReceiveAccount | undefined; t: Messages }) {
  return (
    <div className="rounded-[24px] border border-[#e2ded5] bg-[#faf9f6] p-6">
      <span className="grid size-11 place-items-center rounded-2xl bg-[#fff4cc]">
        <Building2 className="size-5" />
      </span>
      <h3 className="mt-5 text-lg font-semibold tracking-[-0.03em]">
        {account ? t['receive.incompleteTitle'] : t['receive.unavailableTitle']}
      </h3>
      <p className="mt-2 text-sm leading-6 text-[#666660]">
        {account ? t['receive.incompleteBody'] : t['receive.unavailableBody']}
      </p>
      <p className="mt-3 text-xs leading-5 text-[#777770]">{t['receive.doNotSend']}</p>
    </div>
  )
}

function SwiftIdentifiers({ accounts, t }: { accounts: ReceiveAccount[]; t: Messages }) {
  const [copied, setCopied] = useState<string | null>(null)
  const [copyError, setCopyError] = useState(false)
  const groups = useMemo(() => {
    const grouped = new Map<string, ReceiveAccount[]>()
    for (const account of accounts) {
      const identifier = account.iban?.trim() || account.accountNumber?.trim()
      const swiftBic = account.swiftBic?.trim()
      if (!identifier || !swiftBic) continue
      const key = `${identifier}|${swiftBic}`
      grouped.set(key, [...(grouped.get(key) ?? []), account])
    }
    return Array.from(grouped.values())
  }, [accounts])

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

  return (
    <div className="overflow-hidden rounded-[24px] border border-[#e2ded5] bg-white">
      <div className="border-b border-[#ece9e2] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#fff4cc]">
            <Globe2 className="size-4.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
              {t['receive.bankDetails']}
            </p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-[-0.035em]">
              {t['receive.swiftIdentifiersTitle']}
            </h2>
          </div>
        </div>
        <p className="mt-4 text-xs leading-5 text-[#666660]">{t['receive.swiftIdentifiersBody']}</p>
      </div>
      {groups.length > 0 ? (
        <div className="grid gap-3 p-5 sm:p-6">
          {groups.map((group) => {
            const account = group[0]
            const identifierLabel = account.iban ? 'IBAN' : t['bank.accountNumber']
            const identifierValue = account.iban || account.accountNumber || ''
            const regionNames = group
              .map(
                (item) =>
                  t[RECEIVING_REGIONS.find((region) => region.id === item.region)?.nameKey ?? ''],
              )
              .join(' / ')
            const currencies = Array.from(new Set(group.map((item) => item.currency))).join(' / ')
            const fields = [
              {
                key: `${identifierValue}:identifier`,
                label: identifierLabel,
                value: identifierValue,
              },
              {
                key: `${identifierValue}:swift`,
                label: 'SWIFT / BIC',
                value: account.swiftBic || '',
              },
            ]

            return (
              <div
                className="rounded-2xl border border-[#ece9e2] bg-[#faf9f6] p-4"
                key={`${identifierValue}|${account.swiftBic || ''}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <p className="text-sm font-semibold">{regionNames}</p>
                  <p className="text-[11px] font-semibold text-[#8a6a16]">{currencies}</p>
                </div>
                <p className="mt-1 text-xs text-[#777770]">{account.bankName}</p>
                <dl className="mt-3 divide-y divide-[#e7e3db]">
                  {fields.map((field) => (
                    <div className="flex items-center gap-3 py-3" key={field.key}>
                      <dt className="w-24 shrink-0 text-[11px] font-medium text-[#666660]">
                        {field.label}
                      </dt>
                      <dd
                        className="money min-w-0 flex-1 break-words text-sm font-semibold"
                        dir="ltr"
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
                          <Check className="size-3.5 text-[#8a6a16]" />
                        ) : (
                          <Clipboard className="size-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </dl>
              </div>
            )
          })}
        </div>
      ) : (
        <p className="p-5 text-sm leading-6 text-[#666660] sm:p-6">
          {t['receive.swiftMaintenance']}
        </p>
      )}
      <p className="px-5 pb-5 text-[11px] leading-5 text-[#777770] sm:px-6" role="status">
        {copyError ? t['bank.copyError'] : copied ? t['bank.copied'] : t['bank.copyHint']}
      </p>
    </div>
  )
}

function TransferProviders({ t }: { t: Messages }) {
  return (
    <section
      aria-labelledby="transfer-providers-title"
      className="mt-6 rounded-[20px] border border-[#e2ded5] bg-white p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fff4cc]">
            <Clock3 className="size-4 text-[#8a6a16]" />
          </span>
          <div className="min-w-0">
            <h2
              className="text-base font-semibold tracking-[-0.03em]"
              id="transfer-providers-title"
            >
              {t['receive.providersTitle']}
            </h2>
            <p className="mt-1 max-w-2xl text-[11px] leading-5 text-[#666660]">
              {t['receive.providersBody']}
            </p>
          </div>
        </div>
        <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#fff4cc] px-3 py-1.5 text-[11px] font-semibold text-[#786a45]">
          <Clock3 className="size-3.5" />
          {t['receive.providersStatus']}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {TRANSFER_PROVIDERS.map((provider) => (
          <a
            aria-label={`${provider.name} (${provider.availability}): ${t['receive.providersOfficial']}`}
            className="group inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#ece9e2] bg-[#faf9f6] px-3 py-1.5 text-xs font-medium text-[#555550] transition hover:border-[#c9a231] hover:bg-[#fff8df] hover:text-[#111]"
            href={provider.url}
            key={provider.name}
            rel="noreferrer"
            target="_blank"
            title={`${provider.name} — ${provider.availability}`}
          >
            <span>{provider.name}</span>
            <ArrowUpRight className="size-3 shrink-0 text-[#8a6a16] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ))}
      </div>
    </section>
  )
}

export function ReceivePage() {
  const { messages: t } = useLocale()
  const [region, setRegion] = useState<ReceivingRegion>('china')
  const [accounts, setAccounts] = useState<ReceiveAccount[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [noticeOpen, setNoticeOpen] = useState(false)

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
    let retryTimer: ReturnType<typeof setTimeout> | undefined

    const loadAccounts = async (attempt: number) => {
      setLoading(true)
      setLoadError(false)
      try {
        const response = await fetch('/api/receiving/accounts', { cache: 'no-store' })
        if (!response.ok) throw new Error('Unavailable')
        const data = (await response.json()) as { accounts?: ReceiveAccount[] }
        if (!active) return
        setAccounts(
          Array.isArray(data.accounts)
            ? data.accounts.filter(
                (account) => account && isReceivingRegion(account.region) && account.currency,
              )
            : [],
        )
        setLoading(false)
      } catch {
        if (!active) return
        if (attempt < 1) {
          retryTimer = setTimeout(() => void loadAccounts(attempt + 1), 1200)
          return
        }
        setAccounts([])
        setLoadError(true)
        setLoading(false)
      }
    }

    void loadAccounts(0)
    return () => {
      active = false
      if (retryTimer) clearTimeout(retryTimer)
    }
  }, [reloadKey])

  const selectedAccount = accounts.find((account) => account.region === region)
  const accountReady = Boolean(selectedAccount && isReceiveAccountComplete(selectedAccount))
  const hasSwiftIdentifiers = accounts.some(
    (account) =>
      Boolean(account.swiftBic?.trim()) &&
      Boolean(account.iban?.trim() || account.accountNumber?.trim()),
  )
  const showAccountsPanel = loading || accounts.length > 0

  useEffect(() => {
    setNoticeOpen(false)
  }, [selectedAccount?.id])

  const selectRegion = useCallback((nextRegion: ReceivingRegion) => {
    setRegion(nextRegion)
    setNoticeOpen(false)
    try {
      sessionStorage.setItem('landed-receive-region', nextRegion)
    } catch {
      // Region selection still works when browser storage is unavailable.
    }
  }, [])

  useEffect(() => {
    if (loading || loadError || accounts.length === 0) return
    const regionAvailable =
      region === 'swift'
        ? hasSwiftIdentifiers
        : accounts.some((account) => account.region === region)
    if (!regionAvailable) {
      selectRegion(accounts[0].region)
    }
  }, [accounts, hasSwiftIdentifiers, loadError, loading, region, selectRegion])

  const openNotice = () => {
    setNoticeOpen(true)
    window.setTimeout(() => {
      document.getElementById('paid-notice')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 0)
  }

  return (
    <PublicShell>
      <main>
        <section className="relative overflow-hidden bg-[#0c0c0c] text-white">
          <div className="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-[#f4c44e]/10 blur-3xl" />
          <div className="relative mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/75">
              <Globe2 className="size-3.5 text-[#f4c44e]" />
              {t['receive.kicker']}
            </div>
            <h1 className="mt-5 max-w-3xl text-4xl leading-[1.04] font-semibold tracking-[-0.05em] text-balance sm:text-5xl">
              {t['receive.title']}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/62 sm:text-base">
              {t['receive.body']}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-white/55">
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
        </section>

        <section className="bg-[#f4f1ea] px-5 py-8 sm:px-8 sm:py-10">
          <div className="mx-auto max-w-5xl">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-[11px] font-medium text-[#777770]">
              <span>1. {t['steps.1.title']}</span>
              <ArrowRight className="size-3" />
              <span>2. {t['steps.2.title']}</span>
              <ArrowRight className="size-3" />
              <span>3. {t['steps.3.title']}</span>
            </div>

            <div className="rounded-[22px] border border-[#e2ded5] bg-white p-4 sm:p-5">
              <p className="text-xs font-semibold text-[#666660]">{t['receive.selectorLabel']}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {RECEIVING_REGIONS.map((item) => {
                  const selected = region === item.id
                  const available =
                    item.id === 'swift'
                      ? hasSwiftIdentifiers
                      : accounts.some((account) => account.region === item.id)
                  const disabled = !loading && !loadError && accounts.length > 0 && !available
                  return (
                    <button
                      aria-pressed={selected}
                      className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-2.5 text-start transition ${
                        disabled
                          ? 'cursor-not-allowed border-[#e2ded5] bg-[#faf9f6] opacity-45'
                          : selected
                            ? 'border-[#111] bg-[#111] text-white'
                            : 'border-[#e2ded5] bg-[#faf9f6] text-[#111] hover:border-[#bcb6a9]'
                      }`}
                      disabled={disabled}
                      key={item.id}
                      onClick={() => selectRegion(item.id)}
                      type="button"
                    >
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-lg text-[10px] font-bold ${
                          selected ? 'bg-[#f4c44e] text-[#111]' : 'bg-[#fff4cc] text-[#111]'
                        }`}
                      >
                        {item.countryCode}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] leading-4 font-semibold">
                          {t[item.nameKey]}
                        </span>
                        <span
                          className={`block truncate text-[10px] ${selected ? 'text-white/55' : 'text-[#777770]'}`}
                        >
                          {item.id === 'sweden'
                            ? 'SEPA · EUR'
                            : item.id === 'swift'
                              ? 'CHF · IRR · RUB'
                              : item.currency}
                        </span>
                      </span>
                      {selected && <Check className="size-3.5 shrink-0 text-[#f4c44e]" />}
                    </button>
                  )
                })}
              </div>
            </div>

            {loadError && (
              <div
                className="mt-4 flex flex-col gap-3 rounded-2xl border border-[#f1c7c2] bg-[#fff5f3] p-4 sm:flex-row sm:items-center sm:justify-between"
                role="alert"
              >
                <p className="text-sm text-[#a12a20]">{t['receive.loadError']}</p>
                <button
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-full border border-[#e4b6af] px-4 text-xs font-semibold text-[#a12a20]"
                  onClick={() => setReloadKey((key) => key + 1)}
                  type="button"
                >
                  <RefreshCw className="size-3.5" />
                  {t['receive.retry']}
                </button>
              </div>
            )}

            <div
              className={`mt-5 grid items-start gap-5 lg:grid-cols-[1.1fr_.9fr] ${
                showAccountsPanel ? '' : 'hidden'
              }`}
            >
              <div className="min-w-0">
                {loading ? (
                  <div
                    className="rounded-[24px] border border-[#e2ded5] bg-white p-6"
                    role="status"
                  >
                    <LoaderCircle className="size-5 animate-spin text-[#8a6a16]" />
                    <p className="mt-4 text-sm text-[#666660]">{t['receive.loading']}</p>
                    <div className="mt-5 space-y-3">
                      {[1, 2, 3, 4].map((item) => (
                        <div className="h-9 animate-pulse rounded-xl bg-[#f4f1ea]" key={item} />
                      ))}
                    </div>
                  </div>
                ) : selectedAccount && accountReady ? (
                  <BankDetails account={selectedAccount} t={t} />
                ) : region === 'swift' && hasSwiftIdentifiers ? (
                  <SwiftIdentifiers accounts={accounts} t={t} />
                ) : (
                  <DetailsUnavailable account={selectedAccount} t={t} />
                )}

                {region === 'china' && selectedAccount && accountReady && (
                  <div className="mt-3 rounded-2xl border border-[#e5d395] bg-[#fff8df] p-4 text-[11px] leading-5 text-[#786a45]">
                    {t['receive.chinaNote']}
                  </div>
                )}
                {region === 'swift' && hasSwiftIdentifiers && (
                  <div className="mt-3 rounded-2xl border border-[#e5d395] bg-[#fff8df] p-4 text-[11px] leading-5 text-[#786a45]">
                    {t['receive.swiftNote']}
                  </div>
                )}
                {region === 'swift' && (
                  <div className="mt-3 rounded-[24px] border border-[#e2ded5] bg-white p-5 sm:p-6">
                    <div className="flex items-start gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#fff4cc]">
                        <Globe2 className="size-4.5" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold tracking-[-0.03em]">
                          {t['receive.swiftGuideTitle']}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-[#666660]">
                          {t['receive.swiftGuideBody']}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-2xl bg-[#faf9f6] p-4 text-xs leading-5 text-[#666660]">
                      {t['receive.swiftExample']}
                    </div>
                    <a
                      className="mt-4 inline-flex items-center gap-2 text-xs font-semibold underline decoration-[#f4c44e] decoration-2 underline-offset-4"
                      href="https://www.swift.com/standards/data-standards/bic-business-identifier-code"
                      rel="noreferrer"
                      target="_blank"
                    >
                      {t['receive.swiftLinkLabel']}
                      <ArrowRight className="size-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="min-w-0 scroll-mt-6" id="paid-notice">
                {loading ? (
                  <div className="h-72 animate-pulse rounded-[24px] bg-[#e9e5dc]" />
                ) : region === 'swift' && !accountReady ? (
                  <div className="rounded-[24px] border border-[#e2ded5] bg-[#faf9f6] p-5 sm:p-6">
                    <LockKeyhole className="size-5 text-[#8a6a16]" />
                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.03em]">
                      {t['receive.swiftNoticeTitle']}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#666660]">
                      {t['receive.swiftNoticeBody']}
                    </p>
                  </div>
                ) : selectedAccount && accountReady ? (
                  noticeOpen ? (
                    <PaymentNoticeForm
                      account={selectedAccount}
                      key={selectedAccount.id}
                      region={region}
                      t={t}
                    />
                  ) : (
                    <div className="rounded-[24px] border border-[#e2ded5] bg-white p-5 sm:p-6">
                      <span className="grid size-11 place-items-center rounded-2xl bg-[#fff4cc]">
                        <Send className="size-5" />
                      </span>
                      <h2 className="mt-5 text-xl font-semibold tracking-[-0.035em]">
                        {t['receive.nextStepTitle']}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#666660]">
                        {t['receive.nextStepBody']}
                      </p>
                      <div className="mt-5 rounded-2xl bg-[#faf9f6] p-4 text-[11px] leading-5 text-[#666660]">
                        {t['receive.security']}
                      </div>
                      <button
                        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
                        onClick={openNotice}
                        type="button"
                      >
                        {t['receive.sentCta']}
                        <ArrowRight className="size-4" />
                      </button>
                      <p className="mt-3 text-center text-[11px] leading-5 text-[#777770]">
                        {t['notice.resumeHint']}
                      </p>
                    </div>
                  )
                ) : (
                  <div className="rounded-[24px] border border-[#e2ded5] bg-[#faf9f6] p-6">
                    <LockKeyhole className="size-5 text-[#8a6a16]" />
                    <h3 className="mt-4 text-lg font-semibold tracking-[-0.03em]">
                      {t['receive.noticeUnavailableTitle']}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#666660]">
                      {t['receive.noticeUnavailableBody']}
                    </p>
                  </div>
                )}
                <div className="mt-3 flex items-start gap-3 rounded-2xl bg-[#f4f1ea] p-4">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#8a6a16]" />
                  <p className="text-[11px] leading-5 text-[#666660]">{t['receive.security']}</p>
                </div>
              </div>
            </div>

            <TransferProviders t={t} />

            <div className="mt-8 text-center">
              <Link
                className="inline-flex items-center gap-2 text-xs font-semibold underline decoration-[#f4c44e] decoration-2 underline-offset-4"
                href="/"
              >
                {t['notFound.home']}
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  )
}
