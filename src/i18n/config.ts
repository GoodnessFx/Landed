import ar from './messages/ar.json'
import en from './messages/en.json'
import es from './messages/es.json'
import fr from './messages/fr.json'
import ja from './messages/ja.json'
import ko from './messages/ko.json'
import pt from './messages/pt.json'
import sv from './messages/sv.json'
import zhCN from './messages/zh-CN.json'
import zhTW from './messages/zh-TW.json'

export const locales = ['zh-CN', 'en', 'zh-TW', 'fr', 'sv', 'es', 'pt', 'ar', 'ja', 'ko'] as const
export type Locale = (typeof locales)[number]
export type Messages = Record<string, string>

export const languageNames: Record<Locale, string> = {
  'zh-CN': '简体中文',
  en: 'English',
  'zh-TW': '繁體中文',
  fr: 'Français',
  sv: 'Svenska',
  es: 'Español',
  pt: 'Português',
  ar: 'العربية',
  ja: '日本語',
  ko: '한국어',
}

export const messages: Record<Locale, Messages> = {
  'zh-CN': zhCN,
  en,
  'zh-TW': zhTW,
  fr,
  sv,
  es,
  pt,
  ar,
  ja,
  ko,
}

export function resolveLocale(value?: string | null): Locale {
  if (!value) return 'zh-CN'
  const normalized = value.toLowerCase()
  return (
    locales.find((locale) => locale.toLowerCase() === normalized) ??
    locales.find((locale) => normalized.startsWith(locale.split('-')[0].toLowerCase())) ??
    'zh-CN'
  )
}
