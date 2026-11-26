import { getPayload } from 'payload'
import config from '@payload-config'
import type { Config } from '@/payload-types'

export async function getPayloadClient() {
  const payloadConfig = await config
  return getPayload({ config: payloadConfig })
}

/**
 * Find or create a user by email.
 * Used by the sign-in flow. In production this is backed by a verified Google
 * ID token; here it accepts the email from a confirmed Google session so the
 * app can run without OAuth secrets configured.
 */
export async function findOrCreateUserByEmail({
  email,
  name,
  avatar,
}: {
  email: string
  name?: string | null
  avatar?: string | null
}) {
  const payload = await getPayloadClient()

  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    overrideAccess: true,
  })

  if (existing.docs.length > 0) {
    const user = existing.docs[0]
    await payload.update({
      collection: 'users',
      id: user.id,
      data: {
        lastSignedInAt: new Date().toISOString(),
        ...(name && { name }),
        ...(avatar && { avatar }),
      },
      overrideAccess: true,
    })
    return user
  }

  return payload.create({
    collection: 'users',
    data: {
      email,
      name: name ?? email.split('@')[0],
      ...(avatar && { avatar }),
      language: 'zh-CN',
      kycTier: 'tier1',
    },
    overrideAccess: false,
  })
}

export async function getUserById(userId: string | number) {
  const payload = await getPayloadClient()
  const user = await payload.findByID({
    collection: 'users',
    id: userId,
    overrideAccess: true,
    disableErrors: true,
  })
  return user
}

export async function updateUserLanguage(userId: string | number, language: string) {
  const payload = await getPayloadClient()
  return payload.update({
    collection: 'users',
    id: userId,
    data: { language },
    overrideAccess: true,
  })
}

export type User = Config['collections']['users']
