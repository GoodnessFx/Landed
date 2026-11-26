import type { CollectionConfig } from 'payload'

export const Settings: CollectionConfig = {
  slug: 'settings',
  admin: {
    useAsTitle: 'key',
    description:
      'Runtime settings edited by the admin (Tawk.to IDs, provider, rates, cut, maintenance, etc.).',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { isPublic: { equals: true } }
      return { isPublic: { equals: true } }
    },
    create: ({ req }) => req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'key',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      maxLength: 100,
    },
    {
      name: 'value',
      type: 'json',
      required: true,
    },
    {
      name: 'isPublic',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      admin: {
        description: 'When checked, the frontend can read this setting without admin auth.',
      },
    },
    {
      name: 'sensitive',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      admin: {
        description: 'When checked, the value is never returned to the frontend.',
      },
    },
    {
      name: 'description',
      type: 'text',
      required: false,
      maxLength: 300,
    },
  ],
  timestamps: true,
}
