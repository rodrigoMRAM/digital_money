import { useMutation } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'
import { useToken } from '@/app/utils/useToken'

type AddCardInput = {
  cod: number
  expiration_date: string
  first_last_name: string
  number_id: number
}

type AddCardResponse = {
  success?: boolean
  message?: string
  [key: string]: any
}

const addCard = async (accountId: number, token: string, cardData: AddCardInput): Promise<AddCardResponse> => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${accountId}/cards`, {
    method: 'POST',
    headers: {
      'Authorization': `${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(cardData),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Add card failed')
  }
  return res.json()
}

export function useAddCard() {
  const token = useToken();
  const accountId = useSelector((state: RootState) => state.auth.account?.id)
  return useMutation({
    mutationFn: (cardData: AddCardInput) => {
      if (!token || !accountId) throw new Error('No token or accountId')
      return addCard(accountId, token, cardData)
    },
  })
}