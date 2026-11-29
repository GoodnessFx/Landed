'use client'

import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { Brand } from '@/components/brand'
import { LocaleSelect } from '@/components/locale-select'
import { useLocale } from '@/components/locale-provider'

export function PublicFooter() {
  const { messages } = useLocale()

  return (
    <footer className="border-t border-[#f4c44e]/25 bg-[#0c0c0c] text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr_.85fr] lg:gap-16">
          <div>
            <Brand inverse />
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
              {messages['footer.tagline']}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/65">
                {messages['receive.bankOnly']}
              </span>
              <span className="rounded-full border border-white/15 px-3 py-1.5 text-[11px] font-medium text-white/65">
                {messages['receive.manualVerification']}
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#f4c44e] uppercase">
              {messages['receive.kicker']}
            </p>
            <nav aria-label="Footer" className="mt-5 grid gap-3 text-sm text-white/65">
              <Link
                className="flex min-h-12 w-fit items-center transition hover:text-white"
                href="/receive"
              >
                {messages['nav.receive']}
              </Link>
              <Link
                className="flex min-h-12 w-fit items-center transition hover:text-white"
                href="/#how"
              >
                {messages['nav.how']}
              </Link>
              <Link
                className="flex min-h-12 w-fit items-center transition hover:text-white"
                href="/#safety"
              >
                {messages['nav.safety']}
              </Link>
              <Link
                className="flex min-h-12 w-fit items-center transition hover:text-white"
                href="/#faq"
              >
                {messages['nav.support']}
              </Link>
            </nav>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#f4c44e] uppercase">
              {messages['region.swift']}
            </p>
            <nav aria-label="SWIFT resources" className="mt-5 grid gap-3 text-sm text-white/65">
              <Link
                className="flex min-h-12 w-fit items-center transition hover:text-white"
                href="/receive?region=swift"
              >
                {messages['action.receive']}
              </Link>
              <a
                className="inline-flex min-h-12 w-fit items-center gap-1.5 transition hover:text-white"
                href="https://www.swift.com/standards/data-standards/bic-business-identifier-code"
                rel="noreferrer"
                target="_blank"
              >
                {messages['receive.swiftLinkLabel']}
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </nav>
            <div className="mt-7">
              <LocaleSelect inverse />
            </div>
          </div>
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
          <p className="text-xs text-white/55">{messages['footer.rights']}</p>
          <a
            aria-label={messages['a11y.admin']}
            className="group grid size-12 place-items-center rounded-full border border-white/15 transition hover:border-[#f4c44e]/60 hover:bg-[#f4c44e]/10"
            href="/admin"
          >
            <span className="size-1.5 rounded-full bg-white/45 transition group-hover:bg-[#f4c44e]" />
          </a>
        </div>
      </div>
    </footer>
  )
}
