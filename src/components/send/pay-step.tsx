'use client'

import { ArrowRight, Check, ReceiptText } from 'lucide-react'

export function PayStep({ onDone }: { onDone: () => void }) {
  return (
    <div className="py-10 text-center sm:py-16">
      <div className="mx-auto grid size-20 place-items-center rounded-[26px] bg-[#f4c44e] text-[#111]">
        <Check className="size-9" strokeWidth={2.2} />
      </div>
      <p className="mt-7 text-xs font-semibold tracking-[0.15em] text-[#8a6a16] uppercase">
        Sandbox transfer
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em]">Transfer created.</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#666660]">
        Your test transfer is ready. Continue to the sandbox payment screen to complete the
        walkthrough.
      </p>
      <button
        className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#111] px-6 text-sm font-semibold text-white transition hover:bg-[#2b2b2b]"
        onClick={onDone}
        type="button"
      >
        <ReceiptText className="size-4" />
        Go to history
        <ArrowRight className="size-4" />
      </button>
    </div>
  )
}
