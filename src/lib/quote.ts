export const QUOTE_DEFAULTS = {
  rateCnyToUsd: 0.14,
  rateUsdToNgn: 720,
  feePercent: 0.6,
  feeFlatCny: 3,
  rateMarginPercent: 1,
} as const

export function calculateTransferQuote({
  amountCny,
  feePercent = QUOTE_DEFAULTS.feePercent,
  feeFlatCny = QUOTE_DEFAULTS.feeFlatCny,
  rateMarginPercent = QUOTE_DEFAULTS.rateMarginPercent,
}: {
  amountCny: number
  feePercent?: number
  feeFlatCny?: number
  rateMarginPercent?: number
}) {
  const safeAmount = Number.isFinite(amountCny) ? Math.max(0, amountCny) : 0
  const feeCny = safeAmount > 0 ? Math.round(safeAmount * (feePercent / 100)) + feeFlatCny : 0
  const amountUsd = safeAmount * QUOTE_DEFAULTS.rateCnyToUsd
  const payoutAmount = Math.round(
    amountUsd * QUOTE_DEFAULTS.rateUsdToNgn * (1 - rateMarginPercent / 100),
  )
  const effectiveRate =
    QUOTE_DEFAULTS.rateCnyToUsd * QUOTE_DEFAULTS.rateUsdToNgn * (1 - rateMarginPercent / 100)

  return {
    feeCny,
    totalToPayCny: safeAmount + feeCny,
    amountUsd,
    payoutAmount,
    effectiveRate,
  }
}
