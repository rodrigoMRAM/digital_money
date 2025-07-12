import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'

export type TransactionDetail = {
  id: number
  account_id: number
  type: string
  description: string
  origin: string
  destination: string
  amount: number
  dated: string
  // Agrega otros campos si la API devuelve más
}

const fetchTransactionDetail = async (accountId: number, transactionId: number, token: string): Promise<TransactionDetail> => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${accountId}/transactions/${transactionId}`, {
    headers: {
      'Authorization': `${token}`,
      'Content-Type': 'application/json',
    },
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Transaction detail fetch failed')
  }
  return res.json()
}

export function useTransactionDetail(transactionId: number) {
  const token = useSelector((state: RootState) => state.auth.token)
  const accountId = useSelector((state: RootState) => state.auth.account?.id)

  return useQuery({
    queryKey: ['transactionDetail', accountId, transactionId, token],
    queryFn: () => {
      if (!token || !accountId || !transactionId) throw new Error('Missing data')
      return fetchTransactionDetail(accountId, transactionId, token)
    },
    enabled: !!token && !!accountId && !!transactionId,
  })
}