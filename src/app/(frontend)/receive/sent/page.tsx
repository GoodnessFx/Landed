import type { Metadata } from 'next'
import { ReceiveSentPage } from '@/components/receive-sent-page'

export const metadata: Metadata = {
  title: 'Payment notice recorded | Landed',
  description: 'Your payment notice has been recorded for manual review by Landed.',
  robots: { follow: false, index: false },
}

export default async function ReceiveSentRoute({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string | string[] }>
}) {
  const params = await searchParams
  const reference = typeof params.reference === 'string' ? params.reference : undefined
  return <ReceiveSentPage reference={reference} />
}
