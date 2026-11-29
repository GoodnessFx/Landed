'use server'

import { getPayloadClient } from '@/lib/payload'

const REGION_CURRENCIES = {
  china: ['CNY'],
  'hong-kong': ['CNY'],
  us: ['USD'],
  sweden: ['EUR'],
  ireland: ['EUR'],
  eur: ['EUR'],
  uk: ['GBP'],
  swift: ['CHF', 'IRR', 'RUB', 'CNY', 'USD', 'EUR', 'GBP'],
} as const

const SENDER_CURRENCIES = new Set(['CNY', 'USD', 'SEK', 'EUR', 'GBP', 'CHF', 'IRR', 'RUB'])

function cleanString(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

export async function submitPaymentNotice(input: {
  region: string
  receiveAccountId: string
  senderName: string
  senderEmail: string
  senderCountry: string
  amount: number
  currency: string
  paidAt: string
  bankReference?: string
  note?: string
  consent: boolean
  website?: string
}) {
  if (!input || typeof input !== 'object') {
    return { ok: false as const, error: 'validation', errors: ['region'] }
  }
  if (cleanString(input.website, 200)) return { ok: true, reference: null, status: 'submitted' }

  const errors: string[] = []
  const region = cleanString(input.region, 20)
  const receiveAccountId = cleanString(input.receiveAccountId, 64)
  const senderName = cleanString(input.senderName, 200)
  const senderEmail = cleanString(input.senderEmail, 320)
  const senderCountry = cleanString(input.senderCountry, 2).toUpperCase()
  const currency = cleanString(input.currency, 3).toUpperCase()
  const bankReference = cleanString(input.bankReference, 100)
  const note = cleanString(input.note, 500)
  const amount = typeof input.amount === 'number' ? input.amount : Number.NaN
  const paidAt = typeof input.paidAt === 'string' ? new Date(input.paidAt) : new Date(Number.NaN)

  if (!Object.hasOwn(REGION_CURRENCIES, region)) errors.push('region')
  if (!receiveAccountId) errors.push('account')
  if (senderName.length < 2) errors.push('name')
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) errors.push('email')
  if (!/^[A-Z]{2}$/.test(senderCountry)) errors.push('country')
  if (!Number.isFinite(amount) || amount <= 0 || amount > 1_000_000_000) {
    errors.push('amount')
  }
  if (!SENDER_CURRENCIES.has(currency)) errors.push('currency')
  if (
    Object.hasOwn(REGION_CURRENCIES, region) &&
    !REGION_CURRENCIES[region as keyof typeof REGION_CURRENCIES].includes(currency as never)
  ) {
    errors.push('currencyMismatch')
  }
  if (Number.isNaN(paidAt.getTime()) || paidAt.getTime() > Date.now() + 24 * 60 * 60 * 1000) {
    errors.push('date')
  }
  if (input.consent !== true) errors.push('consent')

  if (errors.length > 0) return { ok: false, error: 'validation', errors }

  try {
    const payload = await getPayloadClient()
    const account = await payload.findByID({
      collection: 'receive-accounts',
      id: receiveAccountId,
      overrideAccess: false,
      disableErrors: true,
    })

    if (!account || !account.enabled || account.region !== region) {
      return { ok: false, error: 'accountUnavailable', errors: [] }
    }

    const notice = await payload.create({
      collection: 'payment-notices' as any,
      data: {
        receiveAccount: receiveAccountId,
        senderName,
        senderEmail,
        senderCountry,
        amount,
        currency,
        paidAt: paidAt.toISOString(),
        bankReference: bankReference || null,
        note: note || null,
        consent: true,
      },
      context: { landedTrustedWrite: true },
      overrideAccess: false,
    })

    return {
      ok: true as const,
      reference: (notice as any).reference as string,
      status: (notice as any).status as 'submitted',
    }
  } catch {
    return { ok: false as const, error: 'submitFailed', errors: [] }
  }
}
