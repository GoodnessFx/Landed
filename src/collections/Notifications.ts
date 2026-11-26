import type { CollectionConfig } from 'payload'

export const Notifications: CollectionConfig = {
  slug: 'notifications',
  admin: {
    useAsTitle: 'title',
    description: 'In-app notifications for users.',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { user: { equals: req.user.id } }
      return false
    },
    create: ({ req }) => !!req.user || req.user?.collection === 'admins',
    update: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { user: { equals: req.user.id } }
      return false
    },
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      index: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      maxLength: 200,
    },
    {
      name: 'body',
      type: 'text',
      required: true,
      maxLength: 1000,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Transfer status', value: 'transfer_status' },
        { label: 'Payment', value: 'payment' },
        { label: 'Announcement', value: 'announcement' },
        { label: 'System', value: 'system' },
      ],
      required: true,
    },
    {
      name: 'transfer',
      type: 'relationship',
      relationTo: 'transfers',
      required: false,
    },
    {
      name: 'read',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'link',
      type: 'text',
      required: false,
      maxLength: 500,
    },
  ],
  timestamps: true,
}
