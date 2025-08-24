import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'
import { useToken } from '@/app/utils/useToken'

type UserData = {
  dni: number
  email: string
  firstname: string
  lastname: string
  password: string
  phone: string
}

const fetchUserData = async (id: number, token: string): Promise<UserData> => {
  const res = await fetch(`https://digitalmoney.digitalhouse.com/api/users/${id}`, {
    headers: {
      'Authorization': `${token}`,
    },
  })
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'User fetch failed')
  }
  return res.json()
}

export function useUserData() {
  const token = useToken()
  const userId = useSelector((state: RootState) => state.auth.user?.id)

  return useQuery({
    queryKey: ['user', userId, token],
    queryFn: () => {
      if (!token || !userId) throw new Error('No token or userId')
      return fetchUserData(userId, token)
    },
    enabled: !!token && !!userId,
  })
}