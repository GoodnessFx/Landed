'use server'

import { createHmac, timingSafeEqual } from 'node:crypto'
import config from '@payload-config'
import { findOrCreateUserByEmail, getUserById } from '@/lib/auth'
import { cookies } from 'next/headers'

const SESSION_COOKIE = 'landed_session'

function signSession(value: string, secret: string) {
  return createHmac('sha256', secret).update(value).digest('base64url')
}

function verifySession(value: string, signature: string, secret: string) {
  const expected = Buffer.from(signSession(value, secret))
  const received = Buffer.from(signature)
  return expected.length === received.length && timingSafeEqual(expected, received)
}

async function getSessionSecret() {
  const payloadConfig = await config
  return payloadConfig.secret
}

export async function signInWithGoogle({
  email,
  name,
  avatar,
}: {
  email: string
  name?: string | null
  avatar?: string | null
}) {
  'use server'

  if (!/^sandbox-[0-9a-f-]{36}@landed\.example$/.test(email)) {
    return { error: 'Only founder sandbox accounts can sign in right now.' }
  }

  const user = await findOrCreateUserByEmail({ email, name, avatar })

  // Persist a signed lightweight session cookie so the user stays signed in.
  const cookieStore = await cookies()
  const signature = signSession(String(user.id), await getSessionSecret())
  cookieStore.set(SESSION_COOKIE, `${user.id}.${signature}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/',
  })

  return {
    ok: true,
    user: { id: user.id, email: user.email, name: user.name, avatar: user.avatar },
  }
}

export async function signOut() {
  'use server'

  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  })

  return { ok: true }
}

export async function getSessionUser(): Promise<{
  id: string | number
  email: string
  name: string | null
  avatar: string | null
  language: string
} | null> {
  'use server'

  const cookieStore = await cookies()
  const session = cookieStore.get(SESSION_COOKIE)?.value
  if (!session) return null

  const separator = session.indexOf('.')
  if (separator <= 0) return null

  const userId = session.slice(0, separator)
  const signature = session.slice(separator + 1)
  if (!verifySession(userId, signature, await getSessionSecret())) return null

  const user = await getUserById(userId)
  if (!user) return null

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatar: user.avatar,
    language: user.language,
  }
}
