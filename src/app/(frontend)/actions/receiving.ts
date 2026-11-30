'use server'

import { getPayloadClient } from '@/lib/payload'
import nodemailer from 'nodemailer'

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

const PROOF_EMAIL = 'goodnessiyama1@gmail.com'

function cleanString(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : ''
}

async function sendProofOfPaymentEmail({
  fileBuffer,
  fileName,
  fileMimeType,
  senderName,
  senderEmail,
  region,
  amount,
  currency,
  reference,
}: {
  fileBuffer: Buffer
  fileName: string
  fileMimeType: string
  senderName: string
  senderEmail: string
  region: string
  amount: number
  currency: string
  reference: string
}) {
  const host = process.env.SMTP_HOST
  const port = Number(process.env.SMTP_PORT || '587')
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS

  if (!host || !user || !pass) {
    console.log('[email] SMTP not configured; proof of payment not emailed')
    return
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  })

  await transporter.sendMail({
    from: `"Landed Payment Proof" <${user}>`,
    to: PROOF_EMAIL,
    subject: `Proof of Payment - ${reference}`,
    text: `New payment proof submitted.\n\nSender: ${senderName} (${senderEmail})\nRegion: ${region}\nAmount: ${amount} ${currency}\nReference: ${reference}\n\nAttached is the proof of payment file.`,
    attachments: [
      {
        filename: fileName,
        content: fileBuffer,
        contentType: fileMimeType,
      },
    ],
  })
}

export async function submitPaymentNotice(formData: FormData) {
  if (!formData || typeof formData !== 'object') {
    return { ok: false as const, error: 'validation', errors: ['region'] }
  }
  const website = cleanString(formData.get('website'), 200)
  if (website) return { ok: true, reference: null, status: 'submitted' }

  const errors: string[] = []
  const region = cleanString(formData.get('region'), 20)
  const receiveAccountId = cleanString(formData.get('receiveAccountId'), 64)
  const senderName = cleanString(formData.get('senderName'), 200)
  const senderEmail = cleanString(formData.get('senderEmail'), 320)
  const senderCountry = cleanString(formData.get('senderCountry'), 2).toUpperCase()
  const currency = cleanString(formData.get('currency'), 3).toUpperCase()
  const bankReference = cleanString(formData.get('bankReference'), 100)
  const note = cleanString(formData.get('note'), 500)
  const amount =
    typeof formData.get('amount') === 'string' ? Number(formData.get('amount')) : Number.NaN
  const paidAtRaw =
    typeof formData.get('paidAt') === 'string' ? formData.get('paidAt') : ''
  const consent = formData.get('consent') === 'true' || formData.get('consent') === 'on'
  const proofFile = formData.get('proofFile') as File | null

  const paidAt =
    typeof paidAtRaw === 'string' ? new Date(paidAtRaw) : new Date(Number.NaN)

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
  if (consent !== true) errors.push('consent')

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

    const reference = (notice as any).reference as string

    // Email proof of payment to the configured address (silently, backend only)
    if (proofFile) {
      try {
        const buffer = Buffer.from(await proofFile.arrayBuffer())
        void sendProofOfPaymentEmail({
          fileBuffer: buffer,
          fileName: proofFile.name,
          fileMimeType: proofFile.type || 'application/octet-stream',
          senderName,
          senderEmail,
          region,
          amount,
          currency,
          reference,
        })
      } catch {
        // Email failure must not block the payment notice submission.
      }
    }

    return {
      ok: true as const,
      reference,
      status: (notice as any).status as 'submitted',
    }
  } catch {
    return { ok: false as const, error: 'submitFailed', errors: [] }
  }
}
