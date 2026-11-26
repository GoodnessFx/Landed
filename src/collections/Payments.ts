import type { CollectionConfig } from 'payload'

export const Payments: CollectionConfig = {
  slug: 'payments',
  admin: {
    useAsTitle: 'reference',
    description: 'One payment session per transfer. Customer pays directly; no wallet balance.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { sender: { equals: req.user.id } }
      return false
    },
    create: ({ req }) => !!req.user,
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
      name: 'transfer',
      type: 'relationship',
      relationTo: 'transfers',
      required: true,
      index: true,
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
      name: 'status',
      type: 'select',
      options: [
        { label: 'Created', value: 'created' },
        { label: 'Awaiting payment', value: 'awaiting_payment' },
        { label: 'Paid', value: 'paid' },
        { label: 'Failed', value: 'failed' },
        { label: 'Expired', value: 'expired' },
        { label: 'Refunded', value: 'refunded' },
      ],
      defaultValue: 'created',
      required: true,
      index: true,
    },
    {
      name: 'amountCny',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'currency',
      type: 'text',
      required: true,
      maxLength: 3,
      defaultValue: 'CNY',
    },
    {
      name: 'provider',
      type: 'select',
      options: [
        { label: 'Sandbox', value: 'sandbox' },
        { label: 'Stripe', value: 'stripe' },
        { label: 'Antom / Alipay+', value: 'antom' },
        { label: 'WorldFirst', value: 'worldfirst' },
      ],
      defaultValue: 'sandbox',
      required: true,
    },
    {
      name: 'checkoutUrl',
      type: 'text',
      required: false,
      admin: {
        description: 'Provider checkout URL (WeChat/Alipay QR or deep link).',
      },
    },
    {
      name: 'expiresAt',
      type: 'date',
      required: false,
      admin: {
        description: 'Payment session expiry.',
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
      name: 'webhookReceived',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'webhookPayload',
      type: 'json',
      required: false,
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
