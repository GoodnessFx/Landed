'use client'

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ChevronDown,
  Clipboard,
  Globe2,
  Landmark,
  LockKeyhole,
  Send,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { PublicShell } from '@/components/public-shell'
import { useLocale } from '@/components/locale-provider'
import { RECEIVING_REGIONS } from '@/lib/receiving-regions'

function SectionHeading({
  kicker,
  title,
  centered = false,
}: {
  kicker: string
  title: string
  centered?: boolean
}) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-xs font-semibold tracking-[0.16em] text-[#8a6a16] uppercase">{kicker}</p>
      <h2 className="mt-4 text-3xl leading-[1.06] font-semibold tracking-[-0.045em] text-balance sm:text-4xl lg:text-[46px]">
        {title}
      </h2>
    </div>
  )
}

export function LandingPage() {
  const { messages: t } = useLocale()
  const reducedMotion = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroGlowY = useTransform(heroProgress, [0, 1], [0, 110])
  const heroDetailY = useTransform(heroProgress, [0, 1], [0, -18])
  const steps = [
    { icon: Globe2, title: t['steps.1.title'], body: t['steps.1.body'] },
    { icon: Clipboard, title: t['steps.2.title'], body: t['steps.2.body'] },
    { icon: Send, title: t['steps.3.title'], body: t['steps.3.body'] },
  ]
  const trust = [
    { icon: Landmark, title: t['trust.1.title'], body: t['trust.1.body'] },
    { icon: LockKeyhole, title: t['trust.2.title'], body: t['trust.2.body'] },
    { icon: ShieldCheck, title: t['trust.3.title'], body: t['trust.3.body'] },
    { icon: UserRoundCheck, title: t['trust.4.title'], body: t['trust.4.body'] },
  ]

  return (
    <PublicShell>
      <main>
        <section
          className="surface-grid relative overflow-hidden bg-[#0c0c0c] text-white"
          ref={heroRef}
        >
          <motion.div
            className="pointer-events-none absolute -end-24 top-20 size-80 rounded-full bg-[#f4c44e]/10 blur-3xl"
            style={reducedMotion ? undefined : { y: heroGlowY }}
          />
          <motion.div
            className="pointer-events-none absolute start-[52%] top-28 hidden size-24 rounded-[28px] border border-white/10 lg:block"
            style={reducedMotion ? undefined : { y: heroDetailY, rotate: 12 }}
          />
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
              <h1 className="max-w-[740px] text-[46px] leading-[0.98] font-semibold tracking-[-0.055em] text-balance sm:text-6xl lg:text-[76px]">
                {t['hero.title']}
              </h1>
              <p className="mt-7 max-w-[600px] text-[17px] leading-7 text-white/62 sm:text-lg">
                {t['hero.body']}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  className="button-press inline-flex h-13 items-center justify-center gap-3 rounded-full bg-[#f4c44e] px-6 text-sm font-semibold text-[#111] transition hover:bg-[#ffda75]"
                  href="/receive"
                >
                  {t['action.receive']}
                  <ArrowRight className="size-4" />
                </Link>
                <a
                  className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
                  href="#how"
                >
                  {t['action.how']}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/55">
                <span className="inline-flex items-center gap-2">
                  <Landmark className="size-3.5 text-[#f4c44e]" />
                  {t['hero.note']}
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="size-3.5 text-[#f4c44e]" />
                  {t['receive.manualVerification']}
                </span>
              </div>
            </motion.div>

            <motion.div
              className="relative min-w-0"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              transition={{ delay: 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="absolute -end-3 -top-3 size-20 rounded-[24px] border border-[#f4c44e]/40" />
              <motion.div
                className="relative overflow-hidden rounded-[28px] bg-[#f7f3e8] p-6 text-[#111] sm:p-8"
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
                      {t['hero.cardKicker']}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.035em]">
                      {t['hero.cardTitle']}
                    </h2>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f4c44e]">
                    <Landmark className="size-5" />
                  </span>
                </div>
                <div className="mt-8 grid grid-cols-5 gap-2">
                  {['CNY', 'USD', 'EUR', 'GBP', 'SWIFT'].map((currency) => (
                    <div
                      className="rounded-xl border border-[#ded8ca] bg-white px-2 py-3 text-center text-xs font-bold"
                      key={currency}
                    >
                      {currency}
                    </div>
                  ))}
                </div>
                <div className="my-7 h-px bg-[#dcd6c8]" />
                <div className="space-y-5">
                  {[
                    [t['hero.cardInstructions'], t['hero.cardInstructionsBody']],
                    [t['hero.cardNotice'], t['hero.cardNoticeBody']],
                    [t['hero.cardVerified'], t['hero.cardVerifiedBody']],
                  ].map(([title, body], index) => (
                    <div className="flex items-start gap-3" key={title}>
                      <span
                        className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${
                          index === 2 ? 'bg-[#111] text-[#f4c44e]' : 'bg-[#f4c44e] text-[#111]'
                        }`}
                      >
                        {index === 2 ? <Check className="size-3.5" /> : index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{title}</p>
                        <p className="mt-1 text-xs leading-5 text-[#666660]">{body}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  className="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111] text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
                  href="/receive"
                >
                  {t['action.receive']}
                  <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section className="bg-[#f4c44e] text-[#111]">
          <div className="mx-auto grid max-w-[1240px] divide-y divide-black/15 px-5 sm:px-8 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              { icon: Globe2, label: t['movement.1'], meta: '01' },
              { icon: Building2, label: t['movement.2'], meta: '02' },
              { icon: ShieldCheck, label: t['movement.3'], meta: '03' },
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
              {steps.map((step, index) => (
                <motion.article
                  className="group relative overflow-hidden rounded-[24px] border border-[#e6e3dc] bg-white p-7 transition hover:-translate-y-1 hover:border-[#c9c4b8] sm:p-8"
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  key={step.title}
                  transition={{ delay: index * 0.07, duration: 0.35 }}
                  viewport={{ once: true, amount: 0.4 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-[#fff4cc]">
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

        <section className="bg-[#f4f1ea]" id="regions">
          <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 sm:py-28">
            <SectionHeading kicker={t['receive.regionsKicker']} title={t['receive.regionsTitle']} />
            <p className="mt-5 max-w-xl text-base leading-7 text-[#62625d]">
              {t['receive.regionsBody']}
            </p>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RECEIVING_REGIONS.map((region, index) => (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  key={region.id}
                  transition={{ delay: Math.min(index * 0.045, 0.25), duration: 0.35 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <Link
                    className="group flex h-full min-w-0 flex-col rounded-[24px] border border-[#dfdbd2] bg-white p-6 transition hover:-translate-y-1 hover:border-[#b58b1f] hover:shadow-[0_18px_45px_rgba(17,17,17,0.06)]"
                    href={`/receive?region=${region.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-2xl bg-[#f4c44e] text-xs font-bold">
                        {region.countryCode}
                      </span>
                      <ArrowUpRight className="size-5 text-[#99938a] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#111]" />
                    </div>
                    <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em]">
                      {t[region.nameKey]}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#8a6a16]">
                      {region.id === 'sweden'
                        ? 'SEPA · EUR'
                        : region.id === 'swift'
                          ? 'SWIFT · CHF / IRR / RUB'
                          : region.currency}
                    </p>
                    <p className="mt-4 text-sm leading-6 text-[#666660]">
                      {t[region.descriptionKey]}
                    </p>
                  </Link>
                </motion.div>
              ))}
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
                {trust.map((item) => (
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

        <section className="bg-[#f4c44e] px-5 py-16 sm:px-8 sm:py-20">
          <motion.div
            className="surface-grid relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-[#0c0c0c] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.35 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="pointer-events-none absolute -end-20 -top-24 size-72 rounded-full bg-[#f4c44e]/12 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#f4c44e] uppercase opacity-80">
                  {t['cta.eyebrow']}
                </p>
                <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-balance sm:text-4xl">
                  {t['cta.title']}
                </h2>
                <p className="mt-4 flex items-center gap-2 text-xs text-white/55">
                  <ShieldCheck aria-hidden="true" className="size-4 text-[#f4c44e]" />
                  {t['receive.manualVerification']}
                </p>
              </div>
              <Link
                className="button-press group inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-[#f4c44e] px-6 text-sm font-semibold text-[#111] transition hover:bg-[#ffda75]"
                href="/receive"
              >
                {t['action.receive']}
                <span className="grid size-7 place-items-center rounded-full bg-[#111] text-[#f4c44e] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </PublicShell>
  )
}
