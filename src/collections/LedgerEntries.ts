import type { CollectionConfig } from 'payload'

export const LedgerEntries: CollectionConfig = {
  slug: 'ledger-entries',
  admin: {
    useAsTitle: 'reference',
    description:
      'Immutable double-entry ledger. Business accounting only — never customer balances.',
  },
  access: {
    read: ({ req }) => req.user?.collection === 'admins',
    create: ({ req }) => req.user?.collection === 'admins',
    update: () => false,
    delete: () => false,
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
      name: 'entryType',
      type: 'select',
      options: [
        { label: 'CNY collected', value: 'cny_collected' },
        { label: 'USD received', value: 'usd_received' },
        { label: 'Provider fee', value: 'provider_fee' },
        { label: 'Landed revenue', value: 'landed_revenue' },
        { label: 'Payout', value: 'payout' },
        { label: 'FX adjustment', value: 'fx_adjustment' },
      ],
      required: true,
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
    },
    {
      name: 'currency',
      type: 'text',
      required: true,
      maxLength: 3,
    },
    {
      name: 'rate',
      type: 'number',
      required: false,
      min: 0,
    },
    {
      name: 'description',
      type: 'text',
      required: true,
      maxLength: 300,
    },
    {
      name: 'entryDate',
      type: 'date',
      required: true,
      admin: {
        readOnly: true,
      },
    },
  ],
  timestamps: true,
}
