import type { Metadata } from 'next'
import { ReceivePage } from '@/components/receive-page'

export const metadata: Metadata = {
  title: 'Receive bank transfers | Landed',
  description:
    'Choose a receiving region, copy Landed’s bank-transfer instructions, and notify us after you send.',
  robots: { follow: false, index: false },
}

export default function ReceiveRoute() {
  return <ReceivePage />
}
