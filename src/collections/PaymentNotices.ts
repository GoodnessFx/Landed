import { randomBytes } from 'node:crypto'
import type { Access, CollectionConfig, FieldAccess } from 'payload'

const isAdmin: Access = ({ req }) => req.user?.collection === 'admins'
const isTrustedWrite: Access = ({ req }) =>
  req.user?.collection === 'admins' || req.context?.landedTrustedWrite === true
const isAdminField: FieldAccess = ({ req }) => req.user?.collection === 'admins'
const isTrustedWriteField: FieldAccess = ({ req }) =>
  req.user?.collection === 'admins' || req.context?.landedTrustedWrite === true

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

export const PaymentNotices: CollectionConfig = {
  slug: 'payment-notices',
  admin: {
    useAsTitle: 'reference',
    description:
      'Client-submitted payment notices. A notice is not proof of receipt; an admin must verify the bank credit.',
  },
  access: {
    read: isAdmin,
    create: () => true,
    update: isAdmin,
    delete: isAdmin,
  },
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (!data) return data
        if (data.website) throw new Error('Invalid submission.')

        const accountId =
          typeof data.receiveAccount === 'object' && data.receiveAccount
            ? data.receiveAccount.id
            : data.receiveAccount
        if (!accountId) throw new Error('Choose a receiving account.')

        const account = await req.payload.findByID({
          collection: 'receive-accounts',
          id: accountId,
          overrideAccess: true,
          disableErrors: true,
        })

        if (!account || !account.enabled) {
          throw new Error('The selected receiving account is not available.')
        }

        const accountRegion = account.region
        const allowedCurrencies =
          typeof accountRegion === 'string' && Object.hasOwn(REGION_CURRENCIES, accountRegion)
            ? REGION_CURRENCIES[accountRegion as keyof typeof REGION_CURRENCIES]
            : undefined
        if (
          !(allowedCurrencies as readonly string[] | undefined)?.includes(
            String(data.currency ?? ''),
          )
        ) {
          throw new Error('The sender currency does not match this receiving region.')
        }

        if (operation === 'create') {
          data.reference = `LR-${randomBytes(6).toString('hex').toUpperCase()}`
          data.status = 'submitted'
        }
        data.receiveCurrency = account.currency

        return data
      },
    ],
  },
  fields: [
    {
      name: 'reference',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      maxLength: 32,
      access: {
        create: isTrustedWriteField,
        update: () => false,
      },
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'receiveAccount',
      type: 'relationship',
      relationTo: 'receive-accounts',
      required: true,
      index: true,
    },
    {
      name: 'senderName',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'senderEmail',
      type: 'email',
      required: true,
    },
    {
      name: 'senderCountry',
      type: 'text',
      required: true,
      minLength: 2,
      maxLength: 2,
      admin: {
        description: 'ISO 3166-1 alpha-2 country code.',
      },
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
      min: 0.01,
      max: 1_000_000_000,
    },
    {
      name: 'currency',
      type: 'select',
      required: true,
      options: [
        { label: 'CNY', value: 'CNY' },
        { label: 'USD', value: 'USD' },
        { label: 'SEK', value: 'SEK' },
        { label: 'EUR', value: 'EUR' },
        { label: 'GBP', value: 'GBP' },
        { label: 'CHF', value: 'CHF' },
        { label: 'IRR', value: 'IRR' },
        { label: 'RUB', value: 'RUB' },
      ],
    },
    {
      name: 'receiveCurrency',
      type: 'text',
      required: true,
      maxLength: 3,
      access: {
        create: isTrustedWriteField,
        update: () => false,
      },
      admin: {
        readOnly: true,
        description: 'Derived from the selected receiving account.',
      },
    },
    {
      name: 'paidAt',
      type: 'date',
      required: true,
    },
    {
      name: 'bankReference',
      type: 'text',
      required: false,
      maxLength: 100,
    },
    {
      name: 'note',
      type: 'textarea',
      required: false,
      maxLength: 500,
    },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      admin: {
        description:
          'The sender confirms this notice describes a real bank transfer they initiated.',
      },
    },
    {
      name: 'website',
      type: 'text',
      required: false,
      maxLength: 200,
      access: {
        create: () => true,
        update: isAdminField,
      },
      admin: {
        description: 'Honeypot. Leave empty; bots that fill this field are rejected.',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'submitted',
      options: [
        { label: 'Submitted — unverified', value: 'submitted' },
        { label: 'Verified received', value: 'verified' },
        { label: 'Rejected', value: 'rejected' },
      ],
      access: {
        create: isTrustedWriteField,
        update: isAdminField,
      },
      admin: {
        description: 'Only an admin can verify a notice after checking the bank credit.',
      },
    },
    {
      name: 'adminNote',
      type: 'textarea',
      required: false,
      maxLength: 1000,
      access: {
        create: isAdminField,
        update: isAdminField,
      },
    },
  ],
  timestamps: true,
}
