import { NextResponse } from 'next/server'
import { getSessionUser } from '@/app/(frontend)/actions/auth'

export async function GET() {
  const user = await getSessionUser()
  return NextResponse.json({ user })
}
