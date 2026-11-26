import type { CollectionConfig } from 'payload'

export const Recipients: CollectionConfig = {
  slug: 'recipients',
  admin: {
    useAsTitle: 'fullName',
    description: 'Saved receiver details for quick-repeat sends.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { owner: { equals: req.user.id } }
      return false
    },
    create: ({ req }) => !!req.user,
    update: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { owner: { equals: req.user.id } }
      return false
    },
    delete: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { owner: { equals: req.user.id } }
      return false
    },
  },
  fields: [
    {
      name: 'owner',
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
      name: 'fullName',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'bank',
      type: 'text',
      required: false,
      maxLength: 200,
    },
    {
      name: 'accountNumber',
      type: 'text',
      required: false,
      maxLength: 100,
    },
    {
      name: 'isDefault',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'timesUsed',
      type: 'number',
      defaultValue: 0,
      admin: {
        readOnly: true,
      },
    },
  ],
  timestamps: true,
}
