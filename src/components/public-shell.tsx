'use client'

import { Globe2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { PublicFooter } from '@/components/public-footer'
import { PublicHeader } from '@/components/public-header'
import { useLocale } from '@/components/locale-provider'
import { languageNames } from '@/i18n/config'

export function PublicShell({ children }: { children: ReactNode }) {
  const { messages, suggestedLocale, setLocale, dismissLanguageSuggestion } = useLocale()

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />
      {suggestedLocale && (
        <div className="border-b border-[#eadfb8] bg-[#fff7dc] px-5 py-3 text-[#111]">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-xs leading-5">
              <Globe2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#8a6a16]" />
              <span>
                {messages['language.suggestion']}{' '}
                <strong>{languageNames[suggestedLocale]}</strong>
              </span>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                className="inline-flex h-9 items-center justify-center rounded-full bg-[#111] px-4 text-xs font-semibold text-white transition hover:bg-[#2b2b2b]"
                onClick={() => setLocale(suggestedLocale)}
                type="button"
              >
                {messages['language.switchTo']} {languageNames[suggestedLocale]}
              </button>
              <button
                className="inline-flex h-9 items-center justify-center rounded-full border border-[#d8c98f] px-4 text-xs font-semibold text-[#665219] transition hover:bg-[#fff2bd]"
                onClick={dismissLanguageSuggestion}
                type="button"
              >
                {messages['language.dismiss']}
              </button>
            </div>
          </div>
        </div>
      )}
      {children}
      <PublicFooter />
    </div>
  )
}
