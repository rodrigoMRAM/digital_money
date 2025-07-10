import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'

type DepositInput = {
  amount: number
  dated: string
  destination: string
  origin: string
}

const deposit = async (accountId: number, token: string, data: DepositInput) => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${accountId}/deposits`, {
    method: 'POST',
    headers: {
      'Authorization': `${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Deposit failed')
  }
  return res.json()
}

export function useDeposit() {
  const token = useSelector((state: RootState) => state.auth.token)
  const account = useSelector((state: RootState) => state.auth.account)
  return useMutation({
    mutationFn: (data: Omit<DepositInput, 'destination'> & { destination?: string }) => {
      if (!token || !account?.id) throw new Error('No token or accountId')
      // Si no viene destination, usar el cvu del account
      const destination = data.destination ?? account.cvu
      return deposit(account.id, token, { ...data, destination })
    },
  })
}