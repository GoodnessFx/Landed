import type { CollectionConfig } from 'payload'

export const Countries: CollectionConfig = {
  slug: 'countries',
  admin: {
    useAsTitle: 'name',
    description:
      'Legacy destination countries retained for historical records. The public receiving flow uses Receive Accounts instead.',
  },
  access: {
    read: ({ req }) => req.user?.collection === 'admins',
    create: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Country name (default / zh-CN)',
    },
    {
      name: 'nameTranslations',
      type: 'json',
      label: 'Localized names',
      admin: {
        description:
          'JSON map of locale code to localized name, e.g. {"en": "United Kingdom", "zh-CN": "英国"}.',
      },
    },
    {
      name: 'isoCode',
      type: 'text',
      required: true,
      unique: true,
      maxLength: 2,
      label: 'ISO code',
    },
    {
      name: 'currency',
      type: 'text',
      required: true,
      maxLength: 3,
      label: 'Payout currency (ISO 4217)',
    },
    {
      name: 'payoutMethods',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Bank transfer', value: 'bank' },
        { label: 'Mobile money', value: 'mobile_money' },
      ],
      defaultValue: ['bank'],
      required: true,
    },
    {
      name: 'enabled',
      type: 'checkbox',
      defaultValue: false,
      required: true,
    },
    {
      name: 'minAmountCny',
      type: 'number',
      defaultValue: 1,
      required: true,
      label: 'Min send amount (CNY)',
    },
    {
      name: 'maxAmountCny',
      type: 'number',
      defaultValue: 50000,
      required: true,
      label: 'Max send amount (CNY)',
    },
    {
      name: 'feePercent',
      type: 'number',
      defaultValue: 0.6,
      required: true,
      label: 'Fee percent of CNY amount',
    },
    {
      name: 'feeFlatCny',
      type: 'number',
      defaultValue: 3,
      required: true,
      label: 'Flat fee (CNY)',
    },
    {
      name: 'rateMarginPercent',
      type: 'number',
      defaultValue: 1.0,
      required: true,
      label: 'FX margin percent',
    },
    {
      name: 'requiresReceiverFields',
      type: 'json',
      label: 'Required receiver fields',
      admin: {
        description:
          'JSON array of field names required for this country, e.g. ["fullName", "email", "bank", "accountNumber"].',
      },
    },
    {
      name: 'sanctionsBlocked',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      admin: {
        description: 'When checked, no transfers can be created to this country.',
      },
    },
    {
      name: 'receiverEmailSubject',
      type: 'text',
      required: false,
      label: 'Receiver email subject override',
    },
  ],
  timestamps: true,
}
