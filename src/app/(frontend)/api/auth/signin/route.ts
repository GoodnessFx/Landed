import { NextResponse } from 'next/server'
import { signInWithGoogle } from '@/app/(frontend)/actions/auth'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { email, name, avatar } = body

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const result = await signInWithGoogle({ email, name, avatar })
    if (result.error) return NextResponse.json(result, { status: 400 })
    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Sign in failed' }, { status: 500 })
  }
}
