/**
 * Seed destination countries into Payload.
 *
 * Run once the Payload backend is connected (e.g. inside the Make dev
 * environment where Payload env vars are available):
 *
 *   pnpm exec payload seed --file scripts/seed-countries.mjs
 *
 * Or run directly with the Payload Local API when the dev server is up.
 *
 * Nigeria is enabled at launch. All other countries are disabled until the
 * admin turns them on.
 */
import { getPayload } from 'payload'
import config from '../src/payload-config'

const COUNTRIES = [
  {
    name: 'Nigeria',
    nameTranslations: {
      'zh-CN': '尼日利亚',
      en: 'Nigeria',
      'zh-TW': '尼日利亞',
      fr: 'Nigéria',
      sv: 'Nigeria',
      es: 'Nigeria',
      pt: 'Nigéria',
      ar: 'نيجيريا',
      ja: 'ナイジェリア',
      ko: '나이지리아',
    },
    isoCode: 'NG',
    currency: 'NGN',
    payoutMethods: ['bank', 'mobile_money'],
    enabled: true,
    minAmountCny: 10,
    maxAmountCny: 50000,
    feePercent: 0.6,
    feeFlatCny: 3,
    rateMarginPercent: 1.0,
    requiresReceiverFields: ['fullName', 'email', 'bank', 'accountNumber'],
    sanctionsBlocked: false,
  },
  {
    name: 'Kenya',
    nameTranslations: {
      'zh-CN': '肯尼亚',
      en: 'Kenya',
      'zh-TW': '肯亞',
      fr: 'Kenya',
      sv: 'Kenya',
      es: 'Kenia',
      pt: 'Quênia',
      ar: 'كينيا',
      ja: 'ケニア',
      ko: '케냐',
    },
    isoCode: 'KE',
    currency: 'KES',
    payoutMethods: ['bank', 'mobile_money'],
    enabled: false,
    minAmountCny: 10,
    maxAmountCny: 30000,
    feePercent: 0.8,
    feeFlatCny: 5,
    rateMarginPercent: 1.0,
    requiresReceiverFields: ['fullName', 'email', 'bank', 'accountNumber'],
    sanctionsBlocked: false,
  },
  {
    name: 'Ghana',
    nameTranslations: {
      'zh-CN': '加纳',
      en: 'Ghana',
      'zh-TW': '迦納',
      fr: 'Ghana',
      sv: 'Ghana',
      es: 'Ghana',
      pt: 'Gana',
      ar: 'غانا',
      ja: 'ガーナ',
      ko: '가나',
    },
    isoCode: 'GH',
    currency: 'GHS',
    payoutMethods: ['bank', 'mobile_money'],
    enabled: false,
    minAmountCny: 10,
    maxAmountCny: 30000,
    feePercent: 0.8,
    feeFlatCny: 5,
    rateMarginPercent: 1.0,
    requiresReceiverFields: ['fullName', 'email', 'bank', 'accountNumber'],
    sanctionsBlocked: false,
  },
]

async function main() {
  const payload = await getPayload({ config })

  for (const country of COUNTRIES) {
    const existing = await payload.find({
      collection: 'countries',
      where: { isoCode: { equals: country.isoCode } },
      limit: 1,
      overrideAccess: false,
    })

    if (existing.docs.length > 0) {
      await payload.update({
        collection: 'countries',
        id: existing.docs[0].id,
        data: country,
        overrideAccess: false,
      })
      console.log(`Updated ${country.isoCode} (${country.name})`)
    } else {
      await payload.create({
        collection: 'countries',
        data: country,
        overrideAccess: false,
      })
      console.log(`Created ${country.isoCode} (${country.name})`)
    }
  }

  console.log('Countries seeded.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
