'use client'

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  Globe2,
  HandCoins,
  Landmark,
  LockKeyhole,
  MailCheck,
  Menu,
  ReceiptText,
  ScanLine,
  ShieldCheck,
  UserRoundCheck,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { languageNames, locales, messages, resolveLocale, type Locale } from '@/i18n/config'
import { calculateTransferQuote } from '@/lib/quote'

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      className={`inline-flex items-center gap-2.5 text-[20px] font-semibold tracking-[-0.04em] ${
        inverse ? 'text-white' : 'text-[#111]'
      }`}
      href="/"
    >
      <span className="grid size-8 place-items-center rounded-[10px] bg-[#f4c44e] text-[17px] font-black text-[#111]">
        L
      </span>
      <span>Landed</span>
      <span className="font-cjk text-[16px] font-medium tracking-normal opacity-60">落地</span>
    </Link>
  )
}

function LanguageSelect({
  locale,
  onChange,
  inverse = false,
}: {
  locale: Locale
  onChange: (locale: Locale) => void
  inverse?: boolean
}) {
  return (
    <label
      className={`relative inline-flex items-center ${inverse ? 'text-white' : 'text-[#30302d]'}`}
    >
      <Globe2 aria-hidden="true" className="pointer-events-none absolute start-3 size-4" />
      <span className="sr-only">{messages[locale]['language.label']}</span>
      <select
        aria-label={messages[locale]['language.label']}
        className={`h-11 max-w-40 appearance-none rounded-full border bg-transparent ps-9 pe-8 text-sm font-medium outline-none transition focus:border-[#f4c44e] ${
          inverse
            ? 'border-white/20 hover:border-white/40'
            : 'border-[#deded9] hover:border-[#bdbdb7]'
        }`}
        onChange={(event) => onChange(event.target.value as Locale)}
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

function SectionHeading({
  kicker,
  title,
  centered = false,
  inverse = false,
}: {
  kicker: string
  title: string
  centered?: boolean
  inverse?: boolean
}) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p
        className={`text-xs font-semibold tracking-[0.16em] uppercase ${
          inverse ? 'text-[#f4c44e]' : 'text-[#8a6a16]'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.045em] text-balance sm:text-4xl lg:text-[46px] ${
          inverse ? 'text-white' : 'text-[#111]'
        }`}
      >
        {title}
      </h2>
    </div>
  )
}

export function LandingPage() {
  const reducedMotion = useReducedMotion()
  const [locale, setLocale] = useState<Locale>('zh-CN')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [amount, setAmount] = useState('1000')
  const t = messages[locale]

  useEffect(() => {
    const savedLocale = window.localStorage.getItem('landed-locale')
    const nextLocale = resolveLocale(savedLocale || window.navigator.language)
    setLocale(nextLocale)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
  }, [])

  const changeLocale = (nextLocale: Locale) => {
    setLocale(nextLocale)
    window.localStorage.setItem('landed-locale', nextLocale)
    document.documentElement.lang = nextLocale
    document.documentElement.dir = nextLocale === 'ar' ? 'rtl' : 'ltr'
  }

  const parsedAmount = Math.max(0, Number(amount) || 0)
  const quote = calculateTransferQuote({ amountCny: parsedAmount })
  const fee = quote.feeCny
  const payout = quote.payoutAmount
  const currency = useMemo(
    () => ({
      cny: new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'CNY',
        maximumFractionDigits: 2,
      }),
      ngn: new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'NGN',
        maximumFractionDigits: 0,
      }),
      rate: new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }),
    }),
    [locale],
  )

  return (
    <div id="top" className="bg-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0c0c0c]/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-[1240px] items-center justify-between px-5 sm:px-8">
          <Brand inverse />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {[
              ['#how', t['nav.how']],
              ['#fees', t['nav.fees']],
              ['#safety', t['nav.safety']],
              ['#faq', t['nav.support']],
            ].map(([href, label]) => (
              <a
                className="text-sm font-medium text-white/65 transition hover:text-white"
                href={href}
                key={href}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <LanguageSelect inverse locale={locale} onChange={changeLocale} />
            <Link
              className="inline-flex h-11 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-semibold transition hover:border-white hover:bg-white hover:text-[#111]"
              href="/send"
            >
              {t['action.google']}
            </Link>
          </div>

          <button
            aria-expanded={mobileMenu}
            aria-label={mobileMenu ? t['a11y.closeMenu'] : t['a11y.openMenu']}
            className="grid size-11 place-items-center rounded-full border border-white/20 sm:hidden"
            onClick={() => setMobileMenu((open) => !open)}
            type="button"
          >
            {mobileMenu ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              animate={{ height: 'auto', opacity: 1 }}
              className="overflow-hidden border-t border-white/10 bg-[#0c0c0c] px-5 sm:hidden"
              exit={{ height: 0, opacity: 0 }}
              initial={{ height: 0, opacity: 0 }}
            >
              <nav className="flex flex-col gap-1 py-4">
                {[
                  ['#how', t['nav.how']],
                  ['#fees', t['nav.fees']],
                  ['#safety', t['nav.safety']],
                  ['#faq', t['nav.support']],
                ].map(([href, label]) => (
                  <a
                    className="rounded-xl px-3 py-3 text-sm font-medium text-white/75 hover:bg-white/5 hover:text-white"
                    href={href}
                    key={href}
                    onClick={() => setMobileMenu(false)}
                  >
                    {label}
                  </a>
                ))}
                <div className="mt-3 flex flex-col gap-3 border-t border-white/10 pt-4">
                  <LanguageSelect inverse locale={locale} onChange={changeLocale} />
                  <Link
                    className="inline-flex h-12 items-center justify-center rounded-full bg-[#f4c44e] px-5 text-sm font-semibold text-[#111]"
                    href="/send"
                  >
                    {t['action.start']}
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="surface-grid relative overflow-hidden bg-[#0c0c0c] text-white">
          <div className="pointer-events-none absolute -end-24 top-24 size-72 rounded-full bg-[#f4c44e]/10 blur-3xl" />
          <div className="pointer-events-none absolute start-[48%] top-32 hidden size-24 rotate-12 rounded-[28px] border border-white/10 lg:block" />
          <div className="mx-auto grid max-w-[1240px] grid-cols-[minmax(0,1fr)] gap-14 px-5 py-18 sm:px-8 sm:py-24 lg:grid-cols-[1.04fr_.96fr] lg:items-center lg:gap-20 lg:py-28">
            <motion.div
              className="min-w-0"
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/75">
                <span className="size-1.5 rounded-full bg-[#f4c44e]" />
                {t['hero.eyebrow']}
              </div>
              <h1 className="max-w-[720px] text-[46px] leading-[0.98] font-semibold tracking-[-0.055em] text-balance sm:text-6xl lg:text-[76px]">
                <span className="text-[#f4c44e]">{t['hero.title']}</span>
              </h1>
              <p className="mt-7 max-w-[600px] text-[17px] leading-7 text-white/62 sm:text-lg">
                {t['hero.body']}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  className="button-press inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#f4c44e] px-6 text-sm font-semibold text-[#111] transition hover:bg-[#ffda75]"
                  href="/send"
                >
                  {t['action.start']}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
                  href="#how"
                >
                  {t['action.how']}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/60">
                <span className="inline-flex items-center gap-2">
                  <LockKeyhole className="size-3.5 text-[#f4c44e]" />
                  {t['hero.note']}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[#f4c44e]" />
                  {t['status.sandbox']}
                </span>
              </div>
            </motion.div>

            <RateCalculator
              amount={amount}
              currency={currency}
              effectiveRate={quote.effectiveRate}
              fee={fee}
              onAmountChange={setAmount}
              payout={payout}
              reducedMotion={Boolean(reducedMotion)}
              t={t}
            />
          </div>
        </section>

        <section className="bg-[#f4c44e] text-[#111]">
          <div className="mx-auto grid max-w-[1240px] divide-y divide-black/15 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              { icon: ReceiptText, label: t['movement.1'], meta: 'CNY' },
              { icon: HandCoins, label: t['movement.2'], meta: 'Landed' },
              { icon: Landmark, label: t['movement.3'], meta: 'NGN' },
            ].map((item) => (
              <div
                className="flex items-center gap-4 py-6 md:px-7 md:first:ps-0 md:last:pe-0"
                key={item.label}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-black/20">
                  <item.icon className="size-[18px]" strokeWidth={1.8} />
                </span>
                <p className="flex-1 text-sm font-semibold">{item.label}</p>
                <span className="text-xs font-bold tracking-[0.12em] opacity-55">{item.meta}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="how">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
            <SectionHeading centered kicker={t['steps.kicker']} title={t['steps.title']} />
            <div className="mt-14 grid gap-4 lg:grid-cols-3">
              {[
                { icon: ReceiptText, title: t['steps.1.title'], body: t['steps.1.body'] },
                { icon: ScanLine, title: t['steps.2.title'], body: t['steps.2.body'] },
                { icon: MailCheck, title: t['steps.3.title'], body: t['steps.3.body'] },
              ].map((step, index) => (
                <motion.article
                  className="group relative overflow-hidden rounded-[24px] border border-[#e6e3dc] bg-white p-7 transition hover:-translate-y-1 hover:border-[#c9c4b8] sm:p-8"
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  key={step.title}
                  transition={{ delay: index * 0.07, duration: 0.35 }}
                  viewport={{ once: true, amount: 0.4 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#fff4cc] text-[#111]">
                      <step.icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span className="money text-sm font-semibold text-[#b4afa4]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-10 text-2xl font-semibold tracking-[-0.035em]">{step.title}</h3>
                  <p className="mt-3 text-[15px] leading-6 text-[#666660]">{step.body}</p>
                  <div className="mt-8 h-px w-full bg-[#ece9e2]">
                    <div className="h-px w-0 bg-[#f4c44e] transition-all duration-300 group-hover:w-full" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4f1ea]" id="fees">
          <div className="mx-auto grid max-w-[1240px] gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-24">
            <div>
              <SectionHeading kicker={t['movement.kicker']} title={t['movement.title']} />
              <p className="mt-6 max-w-xl text-base leading-7 text-[#62625d]">
                {t['movement.body']}
              </p>
              <Link
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#111] underline decoration-[#f4c44e] decoration-2 underline-offset-4"
                href="/send"
              >
                {t['action.start']}
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 rounded-[32px] border border-dashed border-[#d7d1c4]" />
              <div className="relative overflow-hidden rounded-[26px] bg-[#0c0c0c] p-6 text-white sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.14em] text-white/60 uppercase">
                    Landed transfer
                  </p>
                  <span className="rounded-full bg-[#f4c44e] px-3 py-1 text-[11px] font-bold text-[#111]">
                    01
                  </span>
                </div>
                <div className="mt-10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-white/60">You pay</p>
                    <p className="money mt-2 text-3xl font-semibold tracking-[-0.04em]">¥ 1,000</p>
                  </div>
                  <ArrowRight className="size-5 text-[#f4c44e]" />
                  <div className="text-end">
                    <p className="text-xs text-white/60">They receive</p>
                    <p className="money mt-2 text-3xl font-semibold tracking-[-0.04em] text-[#f4c44e]">
                      ₦ 99,792
                    </p>
                  </div>
                </div>
                <div className="mt-10 grid grid-cols-3 gap-2 border-t border-white/10 pt-6 text-center text-xs">
                  {['Confirmed', 'Paid', 'Delivered'].map((label, index) => (
                    <div key={label}>
                      <span
                        className={`mx-auto grid size-7 place-items-center rounded-full ${
                          index === 0
                            ? 'bg-[#f4c44e] text-[#111]'
                            : 'border border-white/20 text-white/55'
                        }`}
                      >
                        {index === 0 ? <Check className="size-3.5" /> : index + 1}
                      </span>
                      <p className="mt-2 text-white/60">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="safety">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
            <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
              <div>
                <SectionHeading kicker={t['trust.kicker']} title={t['trust.title']} />
                <div className="mt-9 flex items-start gap-4 rounded-[22px] border border-[#e6e3dc] p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#fff4cc]">
                    <ShieldCheck className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{t['safety.title']}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#666660]">{t['safety.body']}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-px overflow-hidden rounded-[24px] border border-[#e6e3dc] bg-[#e6e3dc] sm:grid-cols-2">
                {[
                  { icon: ReceiptText, title: t['trust.1.title'], body: t['trust.1.body'] },
                  { icon: LockKeyhole, title: t['trust.2.title'], body: t['trust.2.body'] },
                  { icon: Building2, title: t['trust.3.title'], body: t['trust.3.body'] },
                  { icon: CircleHelp, title: t['trust.4.title'], body: t['trust.4.body'] },
                ].map((item) => (
                  <article className="bg-white p-6 sm:p-7" key={item.title}>
                    <item.icon className="size-5 text-[#8a6a16]" strokeWidth={1.8} />
                    <h3 className="mt-6 text-lg font-semibold tracking-[-0.025em]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#666660]">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e6e3dc] bg-[#faf9f6]" id="faq">
          <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
            <SectionHeading kicker={t['faq.kicker']} title={t['faq.title']} />
            <div className="border-t border-[#dcd8cf]">
              {[1, 2, 3, 4].map((number) => (
                <details className="group border-b border-[#dcd8cf]" key={number}>
                  <summary className="flex min-h-18 cursor-pointer list-none items-center justify-between gap-6 py-5 text-start font-medium">
                    {t[`faq.${number}.q`]}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#dcd8cf] transition group-open:rotate-180 group-open:bg-[#f4c44e]">
                      <ChevronDown className="size-4" />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-[15px] leading-6 text-[#666660]">
                    {t[`faq.${number}.a`]}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f4c44e]">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-7 px-5 py-12 sm:px-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase opacity-60">
                {t['status.sandbox']}
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl">
                {t['steps.title']}
              </h2>
            </div>
            <Link
              className="button-press inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2a2a2a]"
              href="/send"
            >
              {t['action.start']}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-[#0c0c0c] text-white" id="footer">
        <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-8">
          <div className="flex flex-col justify-between gap-10 sm:flex-row">
            <div>
              <Brand inverse />
              <p className="mt-4 max-w-xs text-sm leading-6 text-white/60">{t['footer.tagline']}</p>
            </div>
            <div className="flex flex-col items-start gap-5 sm:items-end">
              <LanguageSelect inverse locale={locale} onChange={changeLocale} />
              <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/60">
                <a className="transition hover:text-white" href="#fees">
                  {t['footer.company']}
                </a>
                <a className="transition hover:text-white" href="#footer">
                  {t['footer.terms']}
                </a>
                <a className="transition hover:text-white" href="#footer">
                  {t['footer.privacy']}
                </a>
                <a className="transition hover:text-white" href="#footer">
                  {t['footer.refunds']}
                </a>
                <a className="transition hover:text-white" href="#safety">
                  {t['footer.aml']}
                </a>
              </nav>
            </div>
          </div>
          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <p className="text-xs text-white/60">{t['footer.rights']}</p>
            <a
              aria-label={t['a11y.admin']}
              className="size-2.5 rounded-full border border-white/25 transition hover:border-[#f4c44e] hover:bg-[#f4c44e]"
              href="/admin"
            />
          </div>
        </div>
      </footer>
    </div>
  )
}

function RateCalculator({
  amount,
  currency,
  effectiveRate,
  fee,
  onAmountChange,
  payout,
  reducedMotion,
  t,
}: {
  amount: string
  currency: { cny: Intl.NumberFormat; ngn: Intl.NumberFormat; rate: Intl.NumberFormat }
  effectiveRate: number
  fee: number
  onAmountChange: (amount: string) => void
  payout: number
  reducedMotion: boolean
  t: Record<string, string>
}) {
  const parsedAmount = Math.max(0, Number(amount) || 0)

  return (
    <motion.div
      className="relative min-w-0"
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <div className="absolute -end-3 -top-3 size-20 rounded-[24px] border border-[#f4c44e]/40" />
      <div className="relative rounded-[28px] bg-[#f7f3e8] p-5 text-[#111] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
              {t['calculator.kicker']}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em]">
              {t['calculator.title']}
            </h2>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f4c44e]">
            <ArrowDown className="size-4" />
          </span>
        </div>

        <label className="mt-7 block">
          <span className="field-label">{t['calculator.country']}</span>
          <span className="relative mt-2 flex h-13 items-center rounded-2xl border border-[#dcd6c8] bg-white px-4">
            <span className="pointer-events-none absolute start-4 grid size-7 place-items-center rounded-full bg-[#f1eee6] text-[11px] font-bold">
              NG
            </span>
            <select
              aria-label={t['calculator.country']}
              className="h-full w-full appearance-none bg-transparent ps-11 pe-8 font-medium outline-none"
              defaultValue="NG"
            >
              <option value="NG">{t['country.ng']}</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute end-4 size-4 text-[#666660]"
            />
          </span>
        </label>

        <label className="mt-5 block">
          <span className="field-label">{t['calculator.send']}</span>
          <span className="mt-2 flex h-16 items-center rounded-2xl border border-[#dcd6c8] bg-white px-4 transition focus-within:border-[#b58b1f] focus-within:ring-3 focus-within:ring-[#f4c44e]/25">
            <input
              className="money min-w-0 flex-1 bg-transparent text-2xl font-semibold tracking-[-0.03em] outline-none"
              inputMode="decimal"
              min="0"
              onChange={(event) => onAmountChange(event.target.value.replace(/[^\d.]/g, ''))}
              value={amount}
            />
            <span className="ms-3 rounded-lg bg-[#f1eee6] px-2.5 py-1.5 text-sm font-semibold">
              CNY
            </span>
          </span>
        </label>

        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#dcd6c8]" />
          <span className="grid size-8 place-items-center rounded-full border border-[#dcd6c8] bg-[#f7f3e8] text-[#666660]">
            <ArrowDown className="size-4" />
          </span>
          <span className="h-px flex-1 bg-[#dcd6c8]" />
        </div>

        <div className="rounded-[18px] bg-[#f4c44e] p-4">
          <p className="text-xs font-semibold text-black/55">{t['calculator.gets']}</p>
          <p className="money mt-1 text-3xl font-semibold tracking-[-0.04em]" dir="ltr">
            {currency.ngn.format(payout)}
          </p>
        </div>

        <dl className="mt-5 space-y-3 border-b border-[#dcd6c8] pb-5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-[#6a6a64]">{t['calculator.rate']}</dt>
            <dd className="money font-medium" dir="ltr">
              1 CNY = {currency.rate.format(effectiveRate)} NGN
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-[#6a6a64]">{t['calculator.fee']}</dt>
            <dd className="money font-medium" dir="ltr">
              {currency.cny.format(fee)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="font-semibold">{t['calculator.total']}</dt>
            <dd className="money font-semibold" dir="ltr">
              {currency.cny.format(parsedAmount + fee)}
            </dd>
          </div>
        </dl>

        <Link
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111] text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
          href="/send"
        >
          {t['action.start']}
          <ArrowRight className="size-4" />
        </Link>
        <p className="mt-3 flex items-center justify-center gap-2 text-center text-[11px] leading-4 text-[#666660]">
          <LockKeyhole className="size-3 shrink-0" />
          {t['calculator.lock']}
        </p>
      </div>
    </motion.div>
  )
}
