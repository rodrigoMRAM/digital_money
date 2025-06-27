import { useMutation,useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'

type UserData = {
  dni: number
  email: string
  firstname: string
  lastname: string
  password: string
  phone: string
}

const patchUserData = async (id: number, token: string, data: UserData): Promise<UserData> => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/users/${id}`, {
    method: 'PATCH',
    headers: {
      'Authorization': `${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'User update failed')
  }
  return res.json()
}

export function useUpdateUserData() {
  const token = useSelector((state: RootState) => state.auth.token)
  const userId = useSelector((state: RootState) => state.auth.user?.id)
    const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: UserData) => {
      if (!token || !userId) throw new Error('No token or userId')
      return patchUserData(userId, token, data)
    },
    onSuccess: () => {
      // Invalida la query para que useUserData se actualice automáticamente
      queryClient.invalidateQueries({ queryKey: ['user', userId, token] })
    },
  })
}