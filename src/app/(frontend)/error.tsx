'use client'

import { StatusPage } from '@/components/status-page'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <StatusPage code="!" kind="error" onRetry={reset} />
}
