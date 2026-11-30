import type { Metadata } from 'next'
import { ReceivePage } from '@/components/receive-page'
import { getEnabledReceiveAccounts } from '@/lib/receiving'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Receive bank transfers | Landed',
  description:
    'Choose a receiving region, copy Landed’s bank-transfer instructions, and notify us after you send.',
  robots: { follow: false, index: false },
}

/**
 * Server Component: read receiving instructions on the server so account
 * details are present in the initial HTML instead of relying on a
 * client-side fetch that can fail or be blocked in production.
 */
export default async function ReceiveRoute() {
  const accounts = await getEnabledReceiveAccounts()
  return <ReceivePage accounts={accounts} />
}
