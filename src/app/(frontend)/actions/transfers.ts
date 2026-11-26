'use server'

import { getPayloadClient } from '@/lib/payload'
import { getUserById } from '@/lib/auth'
import { getSessionUser } from '@/app/(frontend)/actions/auth'
import { calculateTransferQuote, QUOTE_DEFAULTS } from '@/lib/quote'

function validateCreateTransfer(formData: any) {
  const errors: string[] = []
  if (!formData.countryId || typeof formData.countryId !== 'string')
    errors.push('countryId is required')
  const amountCny = Number(formData.amountCny)
  if (!amountCny || amountCny <= 0) errors.push('amountCny must be positive')
  const validPurposes = ['family_support', 'education', 'business_payment', 'other']
  if (!validPurposes.includes(formData.purpose)) errors.push('invalid purpose')
  if (
    !formData.receiverFullName ||
    formData.receiverFullName.length < 1 ||
    formData.receiverFullName.length > 200
  )
    errors.push('receiverFullName is required')
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(formData.receiverEmail)) errors.push('receiverEmail is invalid')
  if (formData.note && formData.note.length > 500) errors.push('note is too long')
  if (formData.receiverBank && formData.receiverBank.length > 200)
    errors.push('receiverBank is too long')
  if (formData.receiverAccountNumber && formData.receiverAccountNumber.length > 100)
    errors.push('receiverAccountNumber is too long')
  return { errors, amountCny }
}

export async function createTransfer(formData: {
  countryId: string
  amountCny: number
  purpose: string
  note?: string
  receiverFullName: string
  receiverEmail: string
  receiverBank?: string
  receiverAccountNumber?: string
}) {
  'use server'

  const { errors, amountCny: amt } = validateCreateTransfer(formData)
  if (errors.length > 0) return { error: errors.join(', ') }

  const sessionUser = await getSessionUser()
  if (!sessionUser) return { error: 'Your session expired. Please open the sandbox again.' }

  const user = await getUserById(sessionUser.id)
  if (!user || user.isBlocked) return { error: 'This account cannot create transfers.' }

  const validated = {
    countryId: formData.countryId,
    amountCny: amt,
    purpose: formData.purpose,
    note: formData.note,
    receiverFullName: formData.receiverFullName,
    receiverEmail: formData.receiverEmail,
    receiverBank: formData.receiverBank,
    receiverAccountNumber: formData.receiverAccountNumber,
  }

  const payload = await getPayloadClient()

  const country = await payload.findByID({
    collection: 'countries',
    id: validated.countryId,
    overrideAccess: false,
    user,
  })

  if (!country) {
    return { error: 'Country not found' }
  }
  if (!(country as any).enabled) {
    return { error: 'Destination not available' }
  }
  if ((country as any).sanctionsBlocked) {
    return { error: 'Destination is blocked' }
  }
  if ((country as any).payoutMethods.includes('bank')) {
    if (!validated.receiverBank) return { error: 'Receiver bank name is required' }
    if (!validated.receiverAccountNumber) return { error: 'Receiver account number is required' }
  }

  const amountCny = Number(validated.amountCny)
  if (amountCny < ((country as any).minAmountCny ?? 1)) {
    return { error: 'Amount below minimum' }
  }
  if (amountCny > ((country as any).maxAmountCny ?? 50000)) {
    return { error: 'Amount above maximum' }
  }

  const quote = calculateTransferQuote({
    amountCny,
    feePercent: Number((country as any).feePercent ?? QUOTE_DEFAULTS.feePercent),
    feeFlatCny: Number((country as any).feeFlatCny ?? QUOTE_DEFAULTS.feeFlatCny),
    rateMarginPercent: Number(
      (country as any).rateMarginPercent ?? QUOTE_DEFAULTS.rateMarginPercent,
    ),
  })
  const feeCny = quote.feeCny
  const totalToPayCny = quote.totalToPayCny
  const amountUsd = quote.amountUsd
  const payoutAmount = quote.payoutAmount
  const rateCnyToUsd = QUOTE_DEFAULTS.rateCnyToUsd
  const rateUsdToPayout = QUOTE_DEFAULTS.rateUsdToNgn

  const reference = 'LT' + Math.random().toString(36).slice(2, 12).toUpperCase()
  const rateLockedUntil = new Date(Date.now() + 15 * 60 * 1000).toISOString()

  const transfer = await payload.create({
    collection: 'transfers',
    data: {
      reference,
      sender: user.id,
      country: validated.countryId,
      status: 'awaiting_payment',
      purpose: validated.purpose,
      note: validated.note ?? null,
      amountCny,
      amountUsd: Math.round(amountUsd * 100) / 100,
      feeCny,
      rateCnyToUsd,
      rateUsdToPayout,
      payoutAmount,
      payoutCurrency: (country as any).currency,
      totalToPayCny,
      receiver: {
        fullName: validated.receiverFullName,
        email: validated.receiverEmail,
        bank: validated.receiverBank ?? null,
        accountNumber: validated.receiverAccountNumber ?? null,
      },
      rateLockedUntil,
      sandbox: true,
    },
    overrideAccess: false,
    user,
  })

  const payment = await payload.create({
    collection: 'payments',
    data: {
      reference: 'PAY' + Math.random().toString(36).slice(2, 10).toUpperCase(),
      transfer: transfer.id,
      sender: user.id,
      status: 'awaiting_payment',
      amountCny: totalToPayCny,
      currency: 'CNY',
      provider: 'sandbox',
      checkoutUrl: `/send/${reference}/pay`,
      expiresAt: rateLockedUntil,
      sandbox: true,
    },
    overrideAccess: false,
    user,
  })

  await payload.update({
    collection: 'transfers',
    id: transfer.id,
    data: { payment: payment.id },
    overrideAccess: false,
    user,
  })

  return {
    ok: true,
    transfer: {
      id: transfer.id,
      reference: transfer.reference,
      status: transfer.status,
      amountCny: transfer.amountCny,
      feeCny: transfer.feeCny,
      totalToPayCny: transfer.totalToPayCny,
      payoutAmount: transfer.payoutAmount,
      payoutCurrency: transfer.payoutCurrency,
      rateCnyToUsd: transfer.rateCnyToUsd,
      rateUsdToPayout: transfer.rateUsdToPayout,
      rateLockedUntil: transfer.rateLockedUntil,
      paymentId: payment.id,
      checkoutUrl: payment.checkoutUrl,
    },
  }
}

export async function getTransferByReference(reference: string, userId: string | number) {
  const user = await getUserById(userId)
  if (!user) return null

  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'transfers',
    where: {
      reference: { equals: reference },
      sender: { equals: user.id },
    },
    limit: 1,
    depth: 2,
    overrideAccess: false,
    user,
  })
  return result.docs[0] ?? null
}

export async function getTransfersForUser(userId: string | number) {
  const user = await getUserById(userId)
  if (!user) return []

  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'transfers',
    where: { sender: { equals: user.id } },
    sort: '-createdAt',
    limit: 50,
    depth: 2,
    overrideAccess: false,
    user,
  })
  return result.docs
}

export async function markPaymentPaid({ transferReference }: { transferReference: string }) {
  'use server'

  const sessionUser = await getSessionUser()
  if (!sessionUser) return { error: 'Your session expired. Please open the sandbox again.' }

  const user = await getUserById(sessionUser.id)
  if (!user) return { error: 'Account not found' }

  const payload = await getPayloadClient()

  // Find the payment linked to this transfer reference
  const transfer = await payload.find({
    collection: 'transfers',
    where: {
      reference: { equals: transferReference },
      sender: { equals: user.id },
    },
    limit: 1,
    depth: 1,
    overrideAccess: false,
    user,
  })

  if (transfer.docs.length === 0) return { error: 'Transfer not found' }
  const transferDoc = transfer.docs[0] as any
  if (!transferDoc.sandbox) return { error: 'Only sandbox transfers can be confirmed here' }
  if (!transferDoc.payment) return { error: 'No payment session found' }

  const paymentId =
    typeof transferDoc.payment === 'object' ? transferDoc.payment.id : transferDoc.payment

  await payload.update({
    collection: 'payments',
    id: paymentId,
    data: { status: 'paid', webhookReceived: true },
    overrideAccess: false,
    user,
  })

  await payload.update({
    collection: 'transfers',
    id: transferDoc.id,
    data: { status: 'payment_received' },
    overrideAccess: false,
    user,
  })

  return { ok: true }
}
