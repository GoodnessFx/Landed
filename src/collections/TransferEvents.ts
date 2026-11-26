import type { CollectionConfig } from 'payload'

export const TransferEvents: CollectionConfig = {
  slug: 'transfer-events',
  admin: {
    useAsTitle: 'type',
    description: 'Timeline events for each transfer (status changes, admin notes, emails sent).',
  },
  access: {
    read: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user)
        return {
          transfer: { relationTo: 'transfers', equals: { sender: { equals: req.user.id } } },
        }
      return false
    },
    create: ({ req }) => !!req.user || req.user?.collection === 'admins',
    update: ({ req }) => req.user?.collection === 'admins',
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'transfer',
      type: 'relationship',
      relationTo: 'transfers',
      required: true,
      index: true,
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Created', value: 'created' },
        { label: 'Payment received', value: 'payment_received' },
        { label: 'Processing', value: 'processing' },
        { label: 'Paid out', value: 'paid_out' },
        { label: 'Failed', value: 'failed' },
        { label: 'Refunded', value: 'refunded' },
        { label: 'Cancelled', value: 'cancelled' },
        { label: 'Admin note', value: 'admin_note' },
        { label: 'Email sent', value: 'email_sent' },
      ],
      required: true,
    },
    {
      name: 'description',
      type: 'text',
      required: true,
      maxLength: 500,
    },
    {
      name: 'actor',
      type: 'relationship',
      relationTo: 'users',
      required: false,
      label: 'Admin user',
    },
    {
      name: 'metadata',
      type: 'json',
      required: false,
    },
  ],
  timestamps: true,
}
