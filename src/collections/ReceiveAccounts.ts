import type { CollectionConfig } from 'payload'
import { revalidateReceivingAccounts } from '@/lib/receiving-cache'

const REGION_CURRENCIES = {
  china: 'CNY',
  'hong-kong': 'CNY',
  us: 'USD',
  sweden: 'EUR',
  ireland: 'EUR',
  eur: 'EUR',
  uk: 'GBP',
} as const

const REGION_REQUIRED_FIELDS = {
  china: ['swiftBic'],
  'hong-kong': ['swiftBic', 'bankCode', 'branchCode'],
  us: ['routingNumber', 'swiftBic', 'accountType'],
  sweden: ['iban', 'swiftBic'],
  ireland: ['iban', 'swiftBic'],
  eur: ['iban', 'swiftBic'],
  uk: ['iban', 'sortCode', 'swiftBic'],
  swift: ['swiftBic'],
} as const

const COMMON_REQUIRED_FIELDS = ['beneficiaryName', 'bankName', 'bankAddress'] as const

export const ReceiveAccounts: CollectionConfig = {
  slug: 'receive-accounts',
  admin: {
    useAsTitle: 'region',
    description:
      'Public receiving instructions. Enable a region only after every required bank identifier has been verified.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      return { enabled: { equals: true } }
    },
    create: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  hooks: {
    beforeValidate: [
      ({ data, originalDoc, operation }) => {
        if (!data) return data

        const next = { ...originalDoc, ...data }
        if (Object.hasOwn(REGION_CURRENCIES, next.region)) {
          data.currency = REGION_CURRENCIES[next.region as keyof typeof REGION_CURRENCIES]
        }

        if (operation === 'create' && !data.sortOrder) data.sortOrder = 0

        if (next.enabled) {
          if (!Object.hasOwn(REGION_REQUIRED_FIELDS, next.region)) {
            throw new Error('Cannot enable receiving instructions. Choose a valid region.')
          }

          const required = [
            ...COMMON_REQUIRED_FIELDS,
            ...(!['ireland', 'eur', 'sweden'].includes(next.region) ? ['accountNumber'] : []),
            ...REGION_REQUIRED_FIELDS[next.region as keyof typeof REGION_REQUIRED_FIELDS],
          ]
          const missing = required.filter((field) => !String(next[field] ?? '').trim())
          if (missing.length > 0) {
            throw new Error(`Cannot enable receiving instructions. Missing: ${missing.join(', ')}.`)
          }
        }

        return data
      },
    ],
    afterChange: [revalidateReceivingAccounts],
    afterDelete: [revalidateReceivingAccounts],
  },
  fields: [
    {
      name: 'region',
      type: 'select',
      required: true,
      unique: true,
      index: true,
      options: [
        { label: 'China', value: 'china' },
        { label: 'Hong Kong', value: 'hong-kong' },
        { label: 'United States', value: 'us' },
        { label: 'Sweden / SEPA', value: 'sweden' },
        { label: 'Ireland', value: 'ireland' },
        { label: 'EUR / SEPA', value: 'eur' },
        { label: 'United Kingdom', value: 'uk' },
        { label: 'International / SWIFT', value: 'swift' },
      ],
    },
    {
      name: 'currency',
      type: 'select',
      required: true,
      options: [
        { label: 'CNY', value: 'CNY' },
        { label: 'USD', value: 'USD' },
        { label: 'EUR', value: 'EUR' },
        { label: 'GBP', value: 'GBP' },
      ],
      admin: {
        description:
          'Set automatically for regional accounts. Choose the settlement currency for International / SWIFT.',
      },
    },
    {
      name: 'beneficiaryName',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'bankName',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'bankAddress',
      type: 'textarea',
      required: true,
      maxLength: 500,
    },
    {
      name: 'accountNumber',
      type: 'text',
      required: false,
      maxLength: 100,
      admin: {
        description:
          'Store as text to preserve leading zeroes. Optional for IBAN-only EUR/SEPA regions.',
      },
    },
    {
      name: 'bankCode',
      type: 'text',
      maxLength: 20,
      admin: {
        description: 'Hong Kong bank code.',
      },
    },
    {
      name: 'branchCode',
      type: 'text',
      maxLength: 20,
      admin: {
        description: 'Hong Kong branch code.',
      },
    },
    {
      name: 'iban',
      type: 'text',
      required: false,
      maxLength: 34,
    },
    {
      name: 'routingNumber',
      type: 'text',
      required: false,
      maxLength: 20,
      admin: {
        description: 'US ABA routing number.',
      },
    },
    {
      name: 'sortCode',
      type: 'text',
      required: false,
      maxLength: 6,
    },
    {
      name: 'swiftBic',
      type: 'text',
      required: false,
      maxLength: 11,
      admin: {
        description: 'Required for every enabled international receiving region.',
      },
    },
    {
      name: 'accountType',
      type: 'text',
      required: false,
      maxLength: 50,
    },
    {
      name: 'instructions',
      type: 'textarea',
      required: false,
      maxLength: 1000,
      admin: {
        description: 'Region-specific payment guidance shown to the sender.',
      },
    },
    {
      name: 'enabled',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      admin: {
        description: 'Only enabled records are returned by the public API.',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      defaultValue: 0,
      required: true,
      min: 0,
      admin: {
        description: 'Lower numbers appear first.',
      },
    },
  ],
  timestamps: true,
}
