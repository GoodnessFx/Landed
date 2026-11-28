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

export function matchLocale(value?: string | null): Locale | undefined {
  if (!value) return undefined
  const normalized = value.toLowerCase().replace('_', '-')
  if (normalized.startsWith('zh-hans') || normalized === 'zh-cn') return 'zh-CN'
  if (normalized.startsWith('zh-hant')) return 'zh-TW'
  return (
    locales.find((locale) => locale.toLowerCase() === normalized) ??
    locales.find((locale) => normalized.startsWith(`${locale.split('-')[0].toLowerCase()}-`))
  )
}

export function resolveLocale(value?: string | null, fallback: Locale = 'zh-CN'): Locale {
  return matchLocale(value) ?? fallback
}

const REGION_LOCALES: Record<string, Locale> = {
  'Asia/Shanghai': 'zh-CN',
  'Asia/Chongqing': 'zh-CN',
  'Asia/Hong_Kong': 'zh-CN',
  'Asia/Macau': 'zh-CN',
  'Asia/Urumqi': 'zh-CN',
  'Asia/Taipei': 'zh-TW',
  'Europe/Stockholm': 'sv',
  'Europe/Dublin': 'en',
  'Europe/London': 'en',
  'America/New_York': 'en',
  'America/Chicago': 'en',
  'America/Denver': 'en',
  'America/Los_Angeles': 'en',
  'America/Anchorage': 'en',
  'Pacific/Honolulu': 'en',
}

export function detectDeviceLocale(timeZone?: string, languages: readonly string[] = []): Locale {
  if (timeZone && REGION_LOCALES[timeZone]) return REGION_LOCALES[timeZone]
  for (const language of languages) {
    const locale = matchLocale(language)
    if (locale) return locale
  }
  return 'zh-CN'
}
