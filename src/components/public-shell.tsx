import type { ReactNode } from 'react'
import { PublicFooter } from '@/components/public-footer'
import { PublicHeader } from '@/components/public-header'

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />
      {children}
      <PublicFooter />
    </div>
  )
}
