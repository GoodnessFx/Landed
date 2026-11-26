import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle2, Clock3 } from 'lucide-react'
import { getTransferByReference } from '@/app/(frontend)/actions/transfers'
import { getSessionUser } from '@/app/(frontend)/actions/auth'
import { PrintReceiptButton } from '@/components/receipt-actions'

export default async function ReceiptPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params
  const user = await getSessionUser()

  if (!user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f4f1ea] px-5">
        <div className="w-full max-w-md rounded-[28px] border border-[#dfdbd2] bg-white p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#fff4cc]">
            <CheckCircle2 className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">
            Sign in to view this receipt.
          </h1>
          <p className="mt-3 text-sm text-[#666660]">
            Receipts are private to the account that created the transfer.
          </p>
          <Link
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#111] px-6 text-sm font-semibold text-white"
            href="/send"
          >
            Open Landed
          </Link>
        </div>
      </main>
    )
  }

  const transfer = await getTransferByReference(reference, user.id)
  if (!transfer) notFound()

  const receipt = transfer as any
  const receiver = receipt.receiver ?? {}

  return (
    <main className="min-h-screen bg-[#f4f1ea]">
      <header className="border-b border-white/10 bg-[#0c0c0c] text-white print:hidden">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between px-5 sm:px-8">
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

      <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <Link
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-[#666660] hover:text-[#111] print:hidden"
          href="/history"
        >
          <ArrowLeft className="size-3.5" />
          Back to history
        </Link>

        <article className="overflow-hidden rounded-[28px] border border-[#dfdbd2] bg-white">
          <div className="flex flex-col gap-5 border-b border-[#ece9e2] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#f4c44e]">
                <CheckCircle2 className="size-6" />
              </span>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8a6a16] uppercase">
                  Transfer receipt
                </p>
                <h1 className="money mt-2 text-2xl font-semibold tracking-[-0.035em]">
                  {receipt.reference}
                </h1>
              </div>
            </div>
            <span className="inline-flex w-fit rounded-full border border-[#ead79b] bg-[#fff8df] px-3 py-1.5 text-xs font-semibold text-[#725713] capitalize">
              {receipt.status.replace(/_/g, ' ')}
            </span>
          </div>

          <div className="grid gap-8 p-6 sm:grid-cols-2 sm:p-8">
            <section>
              <h2 className="text-xs font-semibold tracking-[0.12em] text-[#666660] uppercase">
                Sender
              </h2>
              <p className="mt-4 font-semibold">{user.name || user.email}</p>
              <p className="mt-1 break-all text-sm text-[#666660]">{user.email}</p>
            </section>
            <section>
              <h2 className="text-xs font-semibold tracking-[0.12em] text-[#666660] uppercase">
                Receiver
              </h2>
              <p className="mt-4 font-semibold">{receiver.fullName}</p>
              <p className="mt-1 break-all text-sm text-[#666660]">{receiver.email}</p>
              {receiver.bank && (
                <p className="mt-2 text-sm text-[#666660]">
                  {receiver.bank} ·{' '}
                  <span className="money" dir="ltr">
                    {receiver.accountNumber}
                  </span>
                </p>
              )}
            </section>
          </div>

          <div className="px-6 pb-6 sm:px-8 sm:pb-8">
            <div className="rounded-[22px] bg-[#0c0c0c] p-6 text-white">
              <p className="text-xs text-white/60">Receiver gets</p>
              <p
                className="money mt-2 text-4xl font-semibold tracking-[-0.045em] text-[#f4c44e]"
                dir="ltr"
              >
                {receipt.payoutAmount.toLocaleString()} {receipt.payoutCurrency}
              </p>
              <p className="mt-2 text-xs text-white/60">
                {receipt.country?.name ?? 'Local payout'}
              </p>
            </div>

            <dl className="mt-6 divide-y divide-[#ece9e2] text-sm">
              {[
                ['Destination', receipt.country?.name ?? '—'],
                ['Payout currency', receipt.payoutCurrency],
                ['Amount sent', `${receipt.amountCny.toLocaleString()} CNY`],
                ['Landed fee', `${receipt.feeCny.toLocaleString()} CNY`],
                ['Total paid', `${receipt.totalToPayCny.toLocaleString()} CNY`],
              ].map(([label, value]) => (
                <div className="flex items-center justify-between gap-4 py-4" key={label}>
                  <dt className="text-[#666660]">{label}</dt>
                  <dd className="money text-end font-semibold" dir="ltr">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center gap-2 text-xs text-[#666660]">
              <Clock3 className="size-3.5" />
              Created {new Date(receipt.createdAt).toLocaleString()}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#ece9e2] bg-[#faf9f6] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-xs text-[#666660]">Sandbox receipt · no real money moved</p>
            <div className="flex gap-3">
              <PrintReceiptButton />
              <Link
                className="inline-flex h-11 items-center justify-center rounded-full border border-[#dedad1] px-5 text-sm font-semibold hover:bg-white print:hidden"
                href="/history"
              >
                History
              </Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  )
}
