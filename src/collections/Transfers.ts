import type { CollectionConfig } from 'payload'

export const Transfers: CollectionConfig = {
  slug: 'transfers',
  admin: {
    useAsTitle: 'reference',
    description: 'One transfer = one payment. No customer balances or wallets.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { sender: { equals: req.user.id } }
      return false
    },
    create: ({ req }) => {
      if (req.user?.collection === 'admins') return false
      return !!req.user
    },
    update: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { sender: { equals: req.user.id }, sandbox: { equals: true } }
      return false
    },
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'reference',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      maxLength: 32,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'sender',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'country',
      type: 'relationship',
      relationTo: 'countries',
      required: true,
      index: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Awaiting payment', value: 'awaiting_payment' },
        { label: 'Payment received', value: 'payment_received' },
        { label: 'Processing', value: 'processing' },
        { label: 'Paid out', value: 'paid_out' },
        { label: 'Failed', value: 'failed' },
        { label: 'Refunded', value: 'refunded' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
      defaultValue: 'awaiting_payment',
      required: true,
      index: true,
    },
    {
      name: 'purpose',
      type: 'select',
      options: [
        { label: 'Family support', value: 'family_support' },
        { label: 'Education', value: 'education' },
        { label: 'Business payment', value: 'business_payment' },
        { label: 'Other', value: 'other' },
      ],
      required: true,
    },
    {
      name: 'note',
      type: 'text',
      required: false,
      maxLength: 500,
      label: 'Note to receiver',
    },
    {
      name: 'amountCny',
      type: 'number',
      required: true,
      min: 0,
      label: 'Amount to send (CNY)',
    },
    {
      name: 'amountUsd',
      type: 'number',
      required: true,
      min: 0,
      label: 'Amount converted to USD',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'feeCny',
      type: 'number',
      required: true,
      min: 0,
      label: 'Landed fee (CNY)',
    },
    {
      name: 'rateCnyToUsd',
      type: 'number',
      required: true,
      min: 0,
      label: 'FX rate CNY→USD at quote',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'rateUsdToPayout',
      type: 'number',
      required: true,
      min: 0,
      label: 'FX rate USD→payout currency at quote',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'payoutAmount',
      type: 'number',
      required: true,
      min: 0,
      label: 'Amount receiver gets (payout currency)',
    },
    {
      name: 'payoutCurrency',
      type: 'text',
      required: true,
      maxLength: 3,
      label: 'Payout currency',
    },
    {
      name: 'totalToPayCny',
      type: 'number',
      required: true,
      min: 0,
      label: 'Total sender pays (CNY)',
    },
    {
      name: 'receiver',
      type: 'group',
      fields: [
        { name: 'fullName', type: 'text', required: true, maxLength: 200 },
        { name: 'email', type: 'email', required: true },
        { name: 'bank', type: 'text', required: false, maxLength: 200 },
        { name: 'accountNumber', type: 'text', required: false, maxLength: 100 },
        {
          name: 'accountNameVerified',
          type: 'text',
          required: false,
          label: 'Bank-verified account name',
        },
      ],
    },
    {
      name: 'rateLockedUntil',
      type: 'date',
      required: false,
      admin: {
        description: 'Rate lock expires 15 minutes after quote.',
      },
    },
    {
      name: 'payment',
      type: 'relationship',
      relationTo: 'payments',
      required: false,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'payout',
      type: 'relationship',
      relationTo: 'payouts',
      required: false,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'providerReference',
      type: 'text',
      required: false,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'failureReason',
      type: 'text',
      required: false,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'receiverEmailSentAt',
      type: 'date',
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'sandbox',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      admin: {
        readOnly: true,
      },
    },
  ],
  timestamps: true,
}
