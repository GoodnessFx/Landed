import Link from 'next/link'

export function Brand({ inverse = false }: { inverse?: boolean }) {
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
