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
    id: 'hong-kong',
    countryCode: 'HK',
    currency: 'CNY',
    nameKey: 'region.hongKong',
    descriptionKey: 'region.hongKong.description',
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
    id: 'ireland',
    countryCode: 'IE',
    currency: 'EUR',
    nameKey: 'region.ireland',
    descriptionKey: 'region.ireland.description',
  },
  {
    id: 'eur',
    countryCode: 'EUR',
    currency: 'EUR',
    nameKey: 'region.eur',
    descriptionKey: 'region.eur.description',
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

export const TRANSFER_PROVIDERS = [
  { name: 'Zelle', availability: 'US only', url: 'https://www.zelle.com' },
  { name: 'Cash App', availability: 'US and UK', url: 'https://cash.app' },
  { name: 'Venmo', availability: 'US only', url: 'https://venmo.com' },
  {
    name: 'PayPal',
    availability: 'Global (limited in Nigeria)',
    url: 'https://www.paypal.com',
  },
  { name: 'Apple Cash', availability: 'US only', url: 'https://www.apple.com/apple-cash' },
  {
    name: 'Google Pay / Google Wallet',
    availability: 'Varies by country',
    url: 'https://pay.google.com',
  },
  { name: 'Revolut', availability: 'UK, EU, US and others', url: 'https://www.revolut.com' },
  { name: 'Wise', availability: 'Global', url: 'https://wise.com' },
  { name: 'Chime', availability: 'US only', url: 'https://www.chime.com' },
  {
    name: 'Chipper Cash',
    availability: 'Africa, US and UK',
    url: 'https://www.chippercash.com',
  },
  { name: 'Monzo', availability: 'UK', url: 'https://monzo.com' },
  { name: 'Remitly', availability: 'Global (sending money)', url: 'https://www.remitly.com' },
] as const

export type ReceivingRegion = (typeof RECEIVING_REGIONS)[number]['id']

export function isReceivingRegion(value: unknown): value is ReceivingRegion {
  return RECEIVING_REGIONS.some((region) => region.id === value)
}

export function detectReceivingRegion(timeZone?: string): ReceivingRegion {
  if (!timeZone) return 'china'
  if (timeZone.startsWith('Asia/Shanghai')) return 'china'
  if (timeZone.startsWith('Asia/Hong_Kong')) return 'hong-kong'
  if (timeZone.startsWith('America/')) return 'us'
  if (timeZone === 'Europe/Stockholm') return 'sweden'
  if (timeZone === 'Europe/Dublin') return 'ireland'
  if (timeZone === 'Europe/London') return 'uk'
  return 'china'
}

export function senderCurrencies(region: ReceivingRegion): string[] {
  if (region === 'sweden') return ['EUR']
  if (region === 'ireland') return ['EUR']
  if (region === 'swift') return ['CHF', 'IRR', 'RUB', 'CNY', 'USD', 'EUR', 'GBP']
  return [RECEIVING_REGIONS.find((item) => item.id === region)?.currency ?? 'CNY']
}

export function isReceiveAccountComplete(account: ReceiveAccount): boolean {
  const commonFields = [
    account.beneficiaryName,
    account.bankName,
    account.bankAddress,
    account.swiftBic,
  ]
  if (commonFields.some((value) => !value?.trim())) return false
  if (
    account.region !== 'ireland' &&
    account.region !== 'eur' &&
    account.region !== 'sweden' &&
    !account.accountNumber?.trim()
  ) {
    return false
  }
  if (
    account.region === 'hong-kong' &&
    (!account.bankCode?.trim() || !account.branchCode?.trim())
  ) {
    return false
  }
  if (account.region === 'us') {
    return Boolean(account.routingNumber?.trim() && account.accountType?.trim())
  }
  if (account.region === 'uk') {
    return Boolean(account.iban?.trim() && account.sortCode?.trim())
  }
  if (account.region === 'sweden' || account.region === 'eur') {
    return Boolean(account.iban?.trim())
  }
  return true
}
