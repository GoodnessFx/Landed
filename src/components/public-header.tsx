'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useState } from 'react'
import { Brand } from '@/components/brand'
import { LocaleSelect } from '@/components/locale-select'
import { useLocale } from '@/components/locale-provider'

export function PublicHeader() {
  const { messages } = useLocale()
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  })
  const navigation = [
    { href: '/receive', label: messages['nav.receive'] },
    { href: '/#how', label: messages['nav.how'] },
    { href: '/#safety', label: messages['nav.safety'] },
    { href: '/#faq', label: messages['nav.support'] },
  ]

  return (
    <header className="relative sticky top-0 z-40 border-b border-white/10 bg-[#0c0c0c]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Brand inverse priority />
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              className={`text-sm font-medium transition hover:text-white ${
                item.href === '/receive' && pathname === '/receive'
                  ? 'text-[#f4c44e]'
                  : 'text-white/65'
              }`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 sm:flex">
          <LocaleSelect inverse />
          <Link
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#f4c44e] px-5 text-sm font-semibold text-[#111] transition hover:bg-[#ffda75]"
            href="/receive"
          >
            {messages['action.receive']}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? messages['a11y.closeMenu'] : messages['a11y.openMenu']}
          className="button-press grid size-11 place-items-center rounded-full border border-white/20 transition hover:border-white/40 hover:bg-white/5 sm:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-[#f4c44e]"
        style={{ scaleX: reducedMotion ? scrollYProgress : smoothScrollProgress }}
      />
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            aria-label="Mobile"
            className="overflow-hidden border-t border-white/10 bg-[#0c0c0c] px-5 py-4 sm:hidden"
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  className="rounded-xl px-3 py-3 text-sm font-medium text-white/75 hover:bg-white/5 hover:text-white"
                  href={item.href}
                  key={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-3 border-t border-white/10 pt-4">
              <LocaleSelect inverse />
              <Link
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-[#f4c44e] px-4 text-sm font-semibold text-[#111]"
                href="/receive"
                onClick={() => setMenuOpen(false)}
              >
                {messages['action.receive']}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
