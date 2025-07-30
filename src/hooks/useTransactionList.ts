import { useQuery } from '@tanstack/react-query'
import { useSelector } from "react-redux";
import type { RootState } from '@/lib/store'

export type Transaction = {
  account_id: number
  amount: number
  dated: string
  description: string
  destination: string
  id: number
  origin: string
  type: string
}

const fetchTransactions = async (token: string, userId: number): Promise<Transaction[]> => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${userId}/activity`, {
    headers: {
      'Authorization': `${token}`,
    },
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Account fetch failed')
  }
  return res.json()
}

export function useTransactionList() {
  const token = useSelector((state: RootState) => state.auth.token)
  const userId = useSelector((state: RootState) => state.auth.account?.id)

  return useQuery({
    queryKey: ['account', token, userId],
    queryFn: () => {
      if (!token || !userId) throw new Error('No token or userId')
      return fetchTransactions(token, userId)
    },
    enabled: !!token && !!userId,
    select: (data: Transaction[]) => {
      return data
        .slice()
        .sort((a, b) => new Date(b.dated).getTime() - new Date(a.dated).getTime())
    }
  })
}
