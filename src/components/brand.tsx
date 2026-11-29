import Image from 'next/image'
import Link from 'next/link'

export function Brand({
  inverse = false,
  priority = false,
}: {
  inverse?: boolean
  priority?: boolean
}) {
  return (
    <Link
      aria-label="Landed 落地 home"
      className={`group inline-flex flex-col items-center gap-1.5 text-[19px] font-semibold tracking-[-0.04em] ${
        inverse ? 'text-white' : 'text-[#111]'
      }`}
      href="/"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="h-10 w-auto drop-shadow-[0_6px_16px_rgba(244,196,78,0.18)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
        height={321}
        priority={priority}
        src="/landed-logo-v2.webp?v=545e609"
        unoptimized
        width={257}
      />
      <span className="flex items-baseline gap-1.5 leading-none">
        <span>Landed</span>
        <span className="font-cjk text-[14px] font-medium tracking-normal opacity-60">落地</span>
      </span>
    </Link>
  )
}
