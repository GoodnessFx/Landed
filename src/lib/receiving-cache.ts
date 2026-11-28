import { revalidatePath, revalidateTag } from 'next/cache'

export const RECEIVING_ACCOUNTS_TAG = 'receive-accounts-v3'

export function revalidateReceivingAccounts() {
  if (!process.env.NEXT_RUNTIME) return

  revalidateTag(RECEIVING_ACCOUNTS_TAG, 'default')
  revalidatePath('/receive')
}
