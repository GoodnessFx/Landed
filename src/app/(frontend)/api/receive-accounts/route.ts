import { NextResponse } from 'next/server'
import { getEnabledReceiveAccounts } from '@/lib/receiving'

export async function GET() {
  try {
    const accounts = await getEnabledReceiveAccounts()
    return NextResponse.json({ accounts }, { headers: { 'Cache-Control': 'private, no-store' } })
  } catch {
    return NextResponse.json(
      { error: 'Receiving instructions are not available yet.' },
      { status: 503, headers: { 'Cache-Control': 'private, no-store' } },
    )
  }
}
