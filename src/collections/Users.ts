import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    description: 'App users who send money through Landed.',
  },
  auth: true,
  access: {
    read: ({ req }) => {
      // Users can read their own profile; admins can read all
      if (req.user?.collection === 'admins') return true
      if (req.user) return { id: { equals: req.user.id } }
      return false
    },
    create: () => true,
    update: ({ req }) => {
      if (req.user?.collection === 'admins') return true
      if (req.user) return { id: { equals: req.user.id } }
      return false
    },
    delete: ({ req }) => req.user?.collection === 'admins',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      minLength: 1,
      maxLength: 100,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'avatar',
      type: 'text',
      required: false,
    },
    {
      name: 'language',
      type: 'select',
      options: [
        { label: 'Simplified Chinese', value: 'zh-CN' },
        { label: 'English', value: 'en' },
        { label: 'Traditional Chinese', value: 'zh-TW' },
        { label: 'French', value: 'fr' },
        { label: 'Swedish', value: 'sv' },
        { label: 'Spanish', value: 'es' },
        { label: 'Portuguese', value: 'pt' },
        { label: 'Arabic', value: 'ar' },
        { label: 'Japanese', value: 'ja' },
        { label: 'Korean', value: 'ko' },
      ],
      defaultValue: 'zh-CN',
      required: true,
    },
    {
      name: 'country',
      type: 'text',
      required: false,
      maxLength: 2,
      label: 'Country code',
    },
    {
      name: 'kycTier',
      type: 'select',
      options: [
        { label: 'Tier 1', value: 'tier1' },
        { label: 'Tier 2', value: 'tier2' },
      ],
      defaultValue: 'tier1',
      required: true,
      admin: {
        description:
          'Tier 1 = Google sign-in only (low limits). Tier 2 = ID + selfie verification.',
      },
    },
    {
      name: 'isBlocked',
      type: 'checkbox',
      defaultValue: false,
      required: true,
      admin: {
        description: 'Blocked users cannot create transfers.',
      },
    },
    {
      name: 'totalSentCny',
      type: 'number',
      defaultValue: 0,
      required: true,
      admin: {
        readOnly: true,
      },
    },
    {
      name: 'lastSignedInAt',
      type: 'date',
      admin: {
        readOnly: true,
      },
    },
  ],
  timestamps: true,
}
