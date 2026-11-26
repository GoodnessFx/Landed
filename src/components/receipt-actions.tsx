'use client'

import { ReceiptText } from 'lucide-react'

export function PrintReceiptButton() {
  return (
    <button
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#111] px-5 text-sm font-semibold text-white transition hover:bg-[#2b2b2b] print:hidden"
      onClick={() => window.print()}
      type="button"
    >
      <ReceiptText className="size-4" />
      Print receipt
    </button>
  )
}
