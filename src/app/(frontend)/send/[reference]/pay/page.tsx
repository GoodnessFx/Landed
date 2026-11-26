'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/components/auth-provider'
import { markPaymentPaid } from '@/app/(frontend)/actions/transfers'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  LoaderCircle,
  LockKeyhole,
  Smartphone,
} from 'lucide-react'

export default function PayPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()
  const params = useParams()
  const reference = String(params.reference)
  const [status, setStatus] = useState<'idle' | 'paying' | 'paid' | 'error'>('idle')
  const [error, setError] = useState('')

  const handlePay = async () => {
    setStatus('paying')
    setError('')
    try {
      const result = await markPaymentPaid({ transferReference: reference })
      if (result.error) {
        setError(result.error)
        setStatus('error')
        return
      }
      setStatus('paid')
    } catch {
      setError('Payment could not be completed. Please try again.')
      setStatus('error')
    }
  }

  if (isLoading) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#0c0c0c] text-white">
        <LoaderCircle className="size-6 animate-spin text-[#f4c44e]" />
      </main>
    )
  }

  if (!user) {
    return (
      <main className="soft-grid grid min-h-screen place-items-center bg-[#f4f1ea] px-5">
        <div className="w-full max-w-md rounded-[28px] border border-[#dfdbd2] bg-white p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#fff4cc]">
            <LockKeyhole className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">Sign in to continue.</h1>
          <p className="mt-3 text-sm leading-6 text-[#666660]">
            Open the same sandbox account to complete this test transfer.
          </p>
          <Link
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#111] px-6 text-sm font-semibold text-white"
            href="/send"
          >
            Open Landed
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#f4f1ea]">
      <header className="border-b border-white/10 bg-[#0c0c0c] text-white">
        <div className="mx-auto flex h-18 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link
            className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-[-0.04em]"
            href="/"
          >
            <span className="grid size-8 place-items-center rounded-[10px] bg-[#f4c44e] text-[17px] font-black text-[#111]">
              L
            </span>
            Landed
          </Link>
          <Link className="text-sm text-white/60 transition hover:text-white" href="/history">
            History
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="overflow-hidden rounded-[28px] border border-[#dfdbd2] bg-white">
          <div className="border-b border-[#ece9e2] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.15em] text-[#8a6a16] uppercase">
                  Step 4 of 4
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-[-0.045em]">
                  Complete the test payment.
                </h1>
                <p className="mt-3 text-sm leading-6 text-[#666660]">
                  This confirms transfer{' '}
                  <span className="money font-semibold text-[#111]">{reference}</span> in sandbox
                  mode.
                </p>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#fff4cc]">
                <Smartphone className="size-5" />
              </span>
            </div>
          </div>

          <div className="space-y-5 p-6 sm:p-8">
            <section>
              <h2 className="text-sm font-semibold">Payment method</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {[
                  { mark: 'W', name: 'WeChat Pay' },
                  { mark: 'A', name: 'Alipay' },
                ].map((method) => (
                  <div
                    className="flex items-center gap-3 rounded-2xl border border-[#e6e2d9] p-4"
                    key={method.name}
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-[#f4f1ea] text-sm font-bold">
                      {method.mark}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{method.name}</p>
                      <p className="mt-0.5 text-[11px] text-[#666660]">Preview only</p>
                    </div>
                    <Check className="ms-auto size-4 text-[#8a6a16]" />
                  </div>
                ))}
              </div>
            </section>

            <div className="rounded-2xl bg-[#fff8df] p-4">
              <p className="text-sm font-semibold text-[#725713]">Sandbox mode</p>
              <p className="mt-1 text-xs leading-5 text-[#786a45]">
                No real money moves. This button simulates a successful payment so you can test the
                receipt flow.
              </p>
            </div>

            <button
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={status === 'paying' || status === 'paid'}
              onClick={handlePay}
              type="button"
            >
              {status === 'paying' ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <LockKeyhole className="size-4" />
              )}
              {status === 'paying'
                ? 'Processing…'
                : status === 'paid'
                  ? 'Payment confirmed'
                  : 'Confirm sandbox payment'}
            </button>

            {status === 'error' && (
              <p className="text-sm text-[#b42318]" role="alert">
                {error}
              </p>
            )}

            {status === 'paid' && (
              <div
                className="rounded-[22px] border border-[#ead79b] bg-[#fff8df] p-5"
                role="status"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="size-5 text-[#725713]" />
                  <div>
                    <p className="text-sm font-bold text-[#725713]">Payment received</p>
                    <p className="mt-1 text-xs text-[#786a45]">
                      Your sandbox transfer is now being processed.
                    </p>
                  </div>
                </div>
                <button
                  className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white"
                  onClick={() => router.push(`/send/${reference}/receipt`)}
                  type="button"
                >
                  View receipt
                  <ArrowRight className="size-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
