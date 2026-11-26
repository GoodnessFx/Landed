'use client'

import type { Country } from '@/app/(frontend)/send/page'
import { ArrowRight, Globe2, LoaderCircle, MapPin } from 'lucide-react'

export function CountryStep({
  countries,
  loading,
  onSelect,
  error,
}: {
  countries: Country[]
  loading: boolean
  onSelect: (country: Country) => void
  error: string
}) {
  return (
    <div>
      <div className="grid size-11 place-items-center rounded-2xl bg-[#fff4cc]">
        <Globe2 className="size-5" />
      </div>
      <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em]">
        Where should the money go?
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[#666660]">
        Choose the receiver’s country. We’ll show the payout currency and guide you through the
        rest.
      </p>

      <div className="mt-8">
        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2" aria-label="Loading destinations">
            {[0, 1].map((item) => (
              <div
                className="h-36 animate-pulse rounded-[20px] border border-[#ece9e2] bg-[#faf9f6]"
                key={item}
              />
            ))}
          </div>
        ) : countries.length === 0 ? (
          <div className="rounded-[20px] border border-[#e6e2d9] bg-[#faf9f6] px-6 py-10 text-center">
            <MapPin className="mx-auto size-5 text-[#8a6a16]" />
            <h3 className="mt-4 font-semibold">No destinations are available yet.</h3>
            <p className="mt-2 text-sm text-[#777771]">
              Please check back once the first payout route is enabled.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {countries.map((country) => (
              <button
                className="group flex min-h-36 items-center gap-4 rounded-[20px] border border-[#e2ded5] bg-white p-5 text-start transition hover:-translate-y-0.5 hover:border-[#c9a445] hover:shadow-[0_10px_30px_rgba(17,17,17,.06)]"
                key={country.id}
                onClick={() => onSelect(country)}
                type="button"
              >
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#fff4cc] text-sm font-black tracking-[0.08em]">
                  {country.isoCode}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold tracking-[-0.025em]">
                    {country.name}
                  </span>
                  <span className="mt-1 block text-sm text-[#777771]">
                    Receiver gets {country.currency}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8a6a16]">
                    {country.payoutMethods.includes('bank') ? 'Bank payout' : 'Mobile money payout'}
                    <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {loading && (
        <p className="mt-4 flex items-center gap-2 text-xs text-[#777771]">
          <LoaderCircle className="size-3.5 animate-spin" />
          Loading available destinations…
        </p>
      )}

      {error && (
        <div
          className="mt-5 rounded-2xl border border-[#f1c7c2] bg-[#fff5f3] px-4 py-3 text-sm text-[#a12a20]"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="mt-8 flex items-start gap-3 rounded-2xl bg-[#faf9f6] p-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-xs font-bold">
          i
        </span>
        <p className="text-xs leading-5 text-[#777771]">
          Landed is in sandbox mode. You can test the complete experience without moving real money.
        </p>
      </div>
    </div>
  )
}
