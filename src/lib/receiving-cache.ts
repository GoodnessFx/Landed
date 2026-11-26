import { revalidatePath, revalidateTag } from 'next/cache'

export const RECEIVING_ACCOUNTS_TAG = 'receive-accounts'

export function revalidateReceivingAccounts() {
  revalidateTag(RECEIVING_ACCOUNTS_TAG, 'default')
  revalidatePath('/receive')
}
