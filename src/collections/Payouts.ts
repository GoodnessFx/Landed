import type { CollectionConfig } from 'payload'

export const Payouts: CollectionConfig = {
  slug: 'payouts',
  admin: {
    useAsTitle: 'reference',
    description: 'Local payout to receiver in destination country.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { sender: { equals: req.user.id } }
      return false
    },
    create: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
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
      name: 'country',
      type: 'relationship',
      relationTo: 'countries',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Pending', value: 'pending' },
        { label: 'Paid', value: 'paid' },
        { label: 'Failed', value: 'failed' },
        { label: 'Reversed', value: 'reversed' },
      ],
      defaultValue: 'pending',
      required: true,
      index: true,
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 0,
    },
    {
      name: 'currency',
      type: 'text',
      required: true,
      maxLength: 3,
    },
    {
      name: 'receiverName',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'receiverAccount',
      type: 'text',
      required: true,
      maxLength: 100,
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
      name: 'paidAt',
      type: 'date',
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
