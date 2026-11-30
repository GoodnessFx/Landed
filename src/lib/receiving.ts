import { getHardcodedReceiveAccounts } from '@/lib/receiving-accounts'

export type ReceiveAccount = {
  id: string
  region: 'china' | 'hong-kong' | 'us' | 'sweden' | 'ireland' | 'eur' | 'uk' | 'swift'
  currency: 'CNY' | 'USD' | 'EUR' | 'GBP'
  beneficiaryName: string
  bankName: string
  bankAddress: string
  accountNumber: string | null
  bankCode: string | null
  branchCode: string | null
  iban: string | null
  routingNumber: string | null
  sortCode: string | null
  swiftBic: string | null
  accountType: string | null
  instructions: string | null
}

const readEnabledReceiveAccounts = async (): Promise<ReceiveAccount[]> => {
  return getHardcodedReceiveAccounts()
}

export const getEnabledReceiveAccounts = readEnabledReceiveAccounts
