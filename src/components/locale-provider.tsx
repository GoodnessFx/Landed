'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  detectDeviceLocale,
  matchLocale,
  messages,
  type Locale,
  type Messages,
} from '@/i18n/config'

type LocaleContextValue = {
  locale: Locale
  messages: Messages
  suggestedLocale: Locale | null
  setLocale: (locale: Locale) => void
  dismissLanguageSuggestion: () => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('zh-CN')
  const [suggestedLocale, setSuggestedLocale] = useState<Locale | null>(null)

  useEffect(() => {
    let savedLocale: Locale | undefined
    try {
      savedLocale = matchLocale(window.localStorage.getItem('landed-locale'))
    } catch {
      savedLocale = undefined
    }

    let timeZone: string | undefined
    try {
      timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    } catch {
      timeZone = undefined
    }

    const detectedLocale = detectDeviceLocale(timeZone, window.navigator.languages)
    const nextLocale = savedLocale ?? 'zh-CN'
    setLocaleState(nextLocale)
    setSuggestedLocale(!savedLocale && detectedLocale !== nextLocale ? detectedLocale : null)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
  }, [])

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale)
    setSuggestedLocale(null)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
    try {
      window.localStorage.setItem('landed-locale', nextLocale)
    } catch {
      // Language still works for this visit when storage is unavailable.
    }
  }, [])

  const dismissLanguageSuggestion = useCallback(() => setSuggestedLocale(null), [])

  const value = useMemo(
    () => ({
      locale,
      messages: messages[locale],
      suggestedLocale,
      setLocale,
      dismissLanguageSuggestion,
    }),
    [locale, suggestedLocale, setLocale, dismissLanguageSuggestion],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used inside LocaleProvider')
  return context
}

export function BypassLink() {
  const { messages } = useLocale()

  return (
    <a className="figma-bypass-link" href="#root">
      {messages['a11y.skip']}
    </a>
  )
}
