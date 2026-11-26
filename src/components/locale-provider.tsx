'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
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
  setLocale: (locale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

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

    const nextLocale = savedLocale ?? detectDeviceLocale(timeZone, window.navigator.languages)
    setLocaleState(nextLocale)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
  }, [])

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
    try {
      window.localStorage.setItem('landed-locale', nextLocale)
    } catch {
      // Language still works for this visit when storage is unavailable.
    }
  }

  const value = useMemo(() => ({ locale, messages: messages[locale], setLocale }), [locale])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) throw new Error('useLocale must be used inside LocaleProvider')
  return context
}
