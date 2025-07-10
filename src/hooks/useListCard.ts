import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'

type Card = {
  id: number
  cod: number
  expiration_date: string
  first_last_name: string
  number_id: number
  // Agrega otros campos si la API devuelve más
}

const fetchCards = async (accountId: number, token: string): Promise<Card[]> => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${accountId}/cards`, {
    headers: {
      'Authorization': `${token}`,
    },
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Cards fetch failed')
  }
  return res.json()
}

export function useListCard() {
  const token = useSelector((state: RootState) => state.auth.token)
  const accountId = useSelector((state: RootState) => state.auth.account?.id)

  return useQuery({
    queryKey: ['cards', accountId, token],
    queryFn: () => {
      if (!token || !accountId) throw new Error('No token or accountId')
      return fetchCards(accountId, token)
    },
    enabled: !!token && !!accountId,
  })
}