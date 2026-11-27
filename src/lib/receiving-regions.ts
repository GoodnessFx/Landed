import type { ReceiveAccount } from '@/lib/receiving'

export const RECEIVING_REGIONS = [
  {
    id: 'china',
    countryCode: 'CN',
    currency: 'CNY',
    nameKey: 'region.china',
    descriptionKey: 'region.china.description',
  },
  {
    id: 'us',
    countryCode: 'US',
    currency: 'USD',
    nameKey: 'region.us',
    descriptionKey: 'region.us.description',
  },
  {
    id: 'sweden',
    countryCode: 'SE',
    currency: 'EUR',
    nameKey: 'region.sweden',
    descriptionKey: 'region.sweden.description',
  },
  {
    id: 'uk',
    countryCode: 'GB',
    currency: 'GBP',
    nameKey: 'region.uk',
    descriptionKey: 'region.uk.description',
  },
  {
    id: 'swift',
    countryCode: 'SWIFT',
    currency: 'SWIFT',
    nameKey: 'region.swift',
    descriptionKey: 'region.swift.description',
  },
] as const

export type ReceivingRegion = (typeof RECEIVING_REGIONS)[number]['id']

export function isReceivingRegion(value: unknown): value is ReceivingRegion {
  return RECEIVING_REGIONS.some((region) => region.id === value)
}

export function detectReceivingRegion(timeZone?: string): ReceivingRegion {
  if (!timeZone) return 'china'
  if (timeZone.startsWith('Asia/Shanghai') || timeZone.startsWith('Asia/Hong_Kong')) return 'china'
  if (timeZone.startsWith('America/')) return 'us'
  if (timeZone === 'Europe/Stockholm') return 'sweden'
  if (timeZone === 'Europe/London') return 'uk'
  return 'china'
}

export function senderCurrencies(region: ReceivingRegion): string[] {
  if (region === 'sweden') return ['EUR', 'SEK']
  if (region === 'swift') return ['CHF', 'IRR', 'RUB', 'CNY', 'USD', 'EUR', 'GBP']
  return [RECEIVING_REGIONS.find((item) => item.id === region)?.currency ?? 'CNY']
}

export function isReceiveAccountComplete(account: ReceiveAccount): boolean {
  const commonFields = [
    account.beneficiaryName,
    account.bankName,
    account.bankAddress,
    account.accountNumber,
    account.swiftBic,
  ]
  if (commonFields.some((value) => !value?.trim())) return false
  if (account.region === 'us') {
    return Boolean(account.routingNumber?.trim() && account.accountType?.trim())
  }
  if (account.region === 'uk') {
    return Boolean(account.iban?.trim() && account.sortCode?.trim())
  }
  if (account.region === 'sweden') return Boolean(account.iban?.trim())
  return true
}
