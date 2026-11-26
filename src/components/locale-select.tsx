'use client'

import { ChevronDown, Globe2 } from 'lucide-react'
import { languageNames, locales, type Locale } from '@/i18n/config'
import { useLocale } from '@/components/locale-provider'

export function LocaleSelect({ inverse = false }: { inverse?: boolean }) {
  const { locale, messages, setLocale } = useLocale()

  return (
    <label
      className={`relative inline-flex items-center ${inverse ? 'text-white' : 'text-[#30302d]'}`}
    >
      <Globe2 aria-hidden="true" className="pointer-events-none absolute start-3 size-4" />
      <span className="sr-only">{messages['language.label']}</span>
      <select
        aria-label={messages['language.label']}
        className={`h-11 max-w-40 appearance-none rounded-full border bg-transparent ps-9 pe-8 text-sm font-medium outline-none transition focus:border-[#f4c44e] ${
          inverse
            ? 'border-white/20 hover:border-white/40'
            : 'border-[#deded9] hover:border-[#bdbdb7]'
        }`}
        onChange={(event) => setLocale(event.target.value as Locale)}
        title={messages['language.hint']}
        value={locale}
      >
        {locales.map((item) => (
          <option className="text-[#111]" key={item} value={item}>
            {languageNames[item]}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-3 size-4 opacity-60"
      />
    </label>
  )
}
