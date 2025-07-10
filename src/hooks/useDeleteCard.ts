import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'

const deleteCard = async (accountId: number, token: string, cardId: number) => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/accounts/${accountId}/cards/${cardId}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `${token}`,
    },
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Delete card failed')
  }
  return res.json()
}

export function useDeleteCard() {
  const token = useSelector((state: RootState) => state.auth.token)
  const accountId = useSelector((state: RootState) => state.auth.account?.id)
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (cardId: number) => {
      if (!token || !accountId) throw new Error('No token or accountId')
      return deleteCard(accountId, token, cardId)
    },
    onSuccess: () => {
      // Refresca la lista de tarjetas después de eliminar
      queryClient.invalidateQueries({ queryKey: ['cards', accountId, token] })
    },
  })
}