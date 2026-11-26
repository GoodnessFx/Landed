import { getTransfersForUser } from '@/app/(frontend)/actions/transfers'
import { getSessionUser } from '@/app/(frontend)/actions/auth'
import Link from 'next/link'
import { ArrowRight, Clock3, Plus, ReceiptText } from 'lucide-react'

type TransferRow = {
  reference: string
  status: string
  amountCny: number
  payoutAmount: number
  payoutCurrency: string
  createdAt: string
  country?: { name: string } | null
}

function StatusBadge({ status }: { status: string }) {
  const label = status.replace(/_/g, ' ')
  const style =
    status === 'payment_received' || status === 'completed' || status === 'paid'
      ? 'border-[#ead79b] bg-[#fff8df] text-[#725713]'
      : 'border-[#dedad1] bg-[#f4f1ea] text-[#666660]'

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold capitalize ${style}`}
    >
      {label}
    </span>
  )
}

export default async function HistoryPage() {
  const user = await getSessionUser()
  if (!user) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f4f1ea] px-5">
        <div className="w-full max-w-md rounded-[28px] border border-[#dfdbd2] bg-white p-8 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#fff4cc]">
            <ReceiptText className="size-5" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">
            Sign in to see your transfers.
          </h1>
          <p className="mt-3 text-sm text-[#666660]">
            Your transfer history is private to your account.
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

  const transfers = (await getTransfersForUser(user.id)) as TransferRow[]

  return (
    <main className="min-h-screen bg-[#f4f1ea]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0c0c0c] text-white">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            className="inline-flex items-center gap-2.5 text-xl font-semibold tracking-[-0.04em]"
            href="/"
          >
            <span className="grid size-8 place-items-center rounded-[10px] bg-[#f4c44e] text-[17px] font-black text-[#111]">
              L
            </span>
            Landed
          </Link>
          <Link
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#f4c44e] px-4 text-xs font-semibold text-[#111] transition hover:bg-[#ffda75]"
            href="/send"
          >
            <Plus className="size-4" />
            New transfer
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.15em] text-[#8a6a16] uppercase">
              Your activity
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">Transfer history</h1>
            <p className="mt-3 text-sm text-[#666660]">
              Every transfer, with its reference and current status.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#666660]">
            <Clock3 className="size-3.5" />
            {transfers.length} {transfers.length === 1 ? 'transfer' : 'transfers'}
          </div>
        </div>

        {transfers.length === 0 ? (
          <div className="mt-10 rounded-[26px] border border-[#dfdbd2] bg-white px-6 py-16 text-center">
            <span className="mx-auto grid size-14 place-items-center rounded-[20px] bg-[#fff4cc]">
              <ReceiptText className="size-6" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold tracking-[-0.035em]">No transfers yet.</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-[#666660]">
              Your first sandbox transfer will appear here with a receipt and live status.
            </p>
            <Link
              className="mt-7 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
              href="/send"
            >
              Start your first transfer
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-10 hidden overflow-hidden rounded-[24px] border border-[#dfdbd2] bg-white lg:block">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e8e4dc] bg-[#faf9f6] text-xs text-[#666660]">
                    <th className="px-6 py-4 font-semibold">Reference</th>
                    <th className="px-6 py-4 font-semibold">Destination</th>
                    <th className="px-6 py-4 font-semibold">Sent</th>
                    <th className="px-6 py-4 font-semibold">Receiver gets</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4">
                      <span className="sr-only">Receipt</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ece9e2]">
                  {transfers.map((transfer) => (
                    <tr className="transition hover:bg-[#faf9f6]" key={transfer.reference}>
                      <td className="money px-6 py-5 font-semibold">{transfer.reference}</td>
                      <td className="px-6 py-5">{transfer.country?.name ?? '—'}</td>
                      <td className="money px-6 py-5" dir="ltr">
                        {transfer.amountCny.toLocaleString()} CNY
                      </td>
                      <td className="money px-6 py-5 font-bold text-[#725713]" dir="ltr">
                        {transfer.payoutAmount.toLocaleString()} {transfer.payoutCurrency}
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={transfer.status} />
                      </td>
                      <td className="px-6 py-5 text-[#666660]">
                        {new Date(transfer.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-5 text-end">
                        <Link
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111] hover:underline"
                          href={`/send/${transfer.reference}/receipt`}
                        >
                          <ReceiptText className="size-3.5" />
                          Receipt
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 grid gap-3 lg:hidden">
              {transfers.map((transfer) => (
                <article
                  className="rounded-[22px] border border-[#dfdbd2] bg-white p-5"
                  key={transfer.reference}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="money text-sm font-bold">{transfer.reference}</p>
                      <p className="mt-1 text-xs text-[#666660]">
                        {transfer.country?.name ?? 'Destination unavailable'}
                      </p>
                    </div>
                    <StatusBadge status={transfer.status} />
                  </div>
                  <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#ece9e2] pt-4">
                    <div>
                      <p className="text-[11px] text-[#666660]">Receiver gets</p>
                      <p className="money mt-1 text-xl font-bold text-[#725713]" dir="ltr">
                        {transfer.payoutAmount.toLocaleString()} {transfer.payoutCurrency}
                      </p>
                    </div>
                    <Link
                      className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                      href={`/send/${transfer.reference}/receipt`}
                    >
                      Receipt <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  )
}
