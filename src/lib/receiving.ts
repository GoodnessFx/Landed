import { unstable_cache } from 'next/cache'
import { getPayloadClient } from '@/lib/payload'
import { RECEIVING_ACCOUNTS_TAG } from '@/lib/receiving-cache'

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
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'receive-accounts',
    where: { enabled: { equals: true } },
    sort: 'sortOrder',
    limit: 20,
    depth: 0,
    overrideAccess: false,
  })

  return result.docs.map((doc) => ({
    id: String(doc.id),
    region: doc.region,
    currency: doc.currency,
    beneficiaryName: doc.beneficiaryName,
    bankName: doc.bankName,
    bankAddress: doc.bankAddress,
    accountNumber: doc.accountNumber ?? null,
    bankCode: doc.bankCode ?? null,
    branchCode: doc.branchCode ?? null,
    iban: doc.iban ?? null,
    routingNumber: doc.routingNumber ?? null,
    sortCode: doc.sortCode ?? null,
    swiftBic: doc.swiftBic ?? null,
    accountType: doc.accountType ?? null,
    instructions: doc.instructions ?? null,
  }))
}

export const getEnabledReceiveAccounts = process.env.FIGMA_EID
  ? unstable_cache(readEnabledReceiveAccounts, ['enabled-receive-accounts-v3'], {
      tags: [RECEIVING_ACCOUNTS_TAG],
    })
  : readEnabledReceiveAccounts
