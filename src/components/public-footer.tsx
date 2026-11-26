'use client'

import Link from 'next/link'
import { Brand } from '@/components/brand'
import { LocaleSelect } from '@/components/locale-select'
import { useLocale } from '@/components/locale-provider'

export function PublicFooter() {
  const { messages } = useLocale()

  return (
    <footer className="bg-[#0c0c0c] text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <div>
            <Brand inverse />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">
              {messages['footer.tagline']}
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 sm:items-end">
            <LocaleSelect inverse />
            <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
              <Link className="transition hover:text-white" href="/receive">
                {messages['nav.receive']}
              </Link>
              <Link className="transition hover:text-white" href="/#safety">
                {messages['nav.safety']}
              </Link>
              <Link className="transition hover:text-white" href="/#faq">
                {messages['nav.support']}
              </Link>
            </nav>
          </div>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-xs text-white/60">{messages['footer.rights']}</p>
          <a
            aria-label={messages['a11y.admin']}
            className="size-2.5 rounded-full border border-white/25 transition hover:border-[#f4c44e] hover:bg-[#f4c44e]"
            href="/admin"
          />
        </div>
      </div>
    </footer>
  )
}
