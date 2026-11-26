import { NextResponse } from 'next/server'
import { signOut } from '@/app/(frontend)/actions/auth'

export async function POST() {
  await signOut()
  return NextResponse.json({ ok: true })
}
