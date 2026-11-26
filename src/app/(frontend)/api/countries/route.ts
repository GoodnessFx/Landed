import { NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'

export async function GET() {
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'countries',
      where: {
        enabled: { equals: true },
        sanctionsBlocked: { equals: false },
      },
      sort: 'name',
      limit: 100,
      overrideAccess: false,
    })

    const countries = result.docs.map((c: any) => ({
      id: c.id,
      name: c.name,
      isoCode: c.isoCode,
      currency: c.currency,
      payoutMethods: c.payoutMethods,
      minAmountCny: c.minAmountCny,
      maxAmountCny: c.maxAmountCny,
      feePercent: c.feePercent,
      feeFlatCny: c.feeFlatCny,
      rateMarginPercent: c.rateMarginPercent,
    }))

    return NextResponse.json({ countries })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load countries' }, { status: 500 })
  }
}
