'use client'

import { ArrowRight, Check, CheckCircle2, Copy, ShieldCheck } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { PublicShell } from '@/components/public-shell'

async function copyText(value: string) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return
    } catch {
      // Fall back to a temporary selection when clipboard permission is unavailable.
    }
  }
  const textarea = document.createElement('textarea')
  textarea.value = value
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  const copied = document.execCommand('copy')
  textarea.remove()
  if (!copied) throw new Error('Copy failed')
}

export function ReceiveSentPage({ reference }: { reference?: string }) {
  const { messages: t } = useLocale()
  const [noticeReference, setNoticeReference] = useState(reference ?? '')
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)

  useEffect(() => {
    if (noticeReference) return
    try {
      setNoticeReference(sessionStorage.getItem('landed-last-reference') ?? '')
    } catch {
      // The confirmation page still works when browser storage is unavailable.
    }
  }, [noticeReference])

  const copyReference = async () => {
    if (!noticeReference) return
    setCopyError(false)
    try {
      await copyText(noticeReference)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopyError(true)
    }
  }

  return (
    <PublicShell>
      <main>
        <section className="relative overflow-hidden bg-[#0c0c0c] text-white">
          <div className="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full bg-[#f4c44e]/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl px-5 py-12 text-center sm:px-8 sm:py-16">
            <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-[#f4c44e] text-[#111]">
              <CheckCircle2 className="size-8" />
            </div>
            <p className="mt-6 text-[11px] font-semibold tracking-[0.16em] text-[#f4c44e] uppercase">
              {t['receive.kicker']}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-balance sm:text-4xl">
              {t['notice.successTitle']}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/65">
              {t['notice.successBody']}
            </p>
          </div>
        </section>

        <section className="bg-[#f4f1ea] px-5 py-10 sm:px-8 sm:py-14">
          <div className="mx-auto max-w-xl">
            <div className="rounded-[26px] border border-[#e2ded5] bg-white p-6 text-center sm:p-8">
              {noticeReference ? (
                <>
                  <p className="text-xs font-medium text-[#666660]">{t['notice.reference']}</p>
                  <div className="mx-auto mt-3 flex max-w-sm items-center gap-3 rounded-2xl border border-[#e5d395] bg-[#fff8df] p-4">
                    <p className="money min-w-0 flex-1 truncate text-xl font-bold" dir="ltr">
                      {noticeReference}
                    </p>
                    <button
                      aria-label={`${t['bank.copy']} ${t['notice.reference']}`}
                      className="grid size-9 shrink-0 place-items-center rounded-full border border-[#d8c780] bg-white/70 text-[#786a45] transition hover:border-[#b58b1f]"
                      onClick={copyReference}
                      type="button"
                    >
                      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-[#786a45]" role="status">
                    {copyError ? t['bank.copyError'] : copied ? t['bank.copied'] : t['sent.help']}
                  </p>
                </>
              ) : (
                <p className="text-sm leading-6 text-[#666660]">{t['sent.help']}</p>
              )}

              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#faf9f6] p-4 text-start">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#8a6a16]" />
                <p className="text-[11px] leading-5 text-[#666660]">{t['notice.unverified']}</p>
              </div>

              <Link
                className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
                href="/receive"
              >
                {t['sent.back']}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  )
}
