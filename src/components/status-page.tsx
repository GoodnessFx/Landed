'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { messages, resolveLocale, type Locale } from '@/i18n/config'

export function StatusPage({
  code,
  kind,
  onRetry,
}: {
  code: string
  kind: 'error' | 'notFound'
  onRetry?: () => void
}) {
  const [locale, setLocale] = useState<Locale>('zh-CN')

  useEffect(() => {
    setLocale(resolveLocale(window.localStorage.getItem('landed-locale') || navigator.language))
  }, [])

  const t = messages[locale]

  return (
    <main className="soft-grid grid min-h-screen place-items-center bg-[#f4f1ea] px-5 py-20 text-center">
      <div>
        <div className="mx-auto grid size-16 place-items-center rounded-[22px] bg-[#f4c44e] text-xl font-black">
          {code}
        </div>
        <h1 className="mt-8 text-4xl font-semibold tracking-[-0.05em] text-balance sm:text-5xl">
          {t[`${kind}.title`]}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[#666660]">{t[`${kind}.body`]}</p>
        {onRetry ? (
          <button
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
            onClick={onRetry}
            type="button"
          >
            {t['error.retry']}
            <ArrowRight className="size-4" />
          </button>
        ) : (
          <Link
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
            href="/"
          >
            {t['notFound.home']}
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
    </main>
  )
}
