import { useQuery } from '@tanstack/react-query'
import { useSelector } from "react-redux";
import type { RootState } from '@/lib/store'
type AccountResponse = {
  id: number
  user_id: number
  cvu: string
  alias: string
  available_amount: number
}

const fetchAccount = async (token: string): Promise<AccountResponse> => {
  const res = await fetch('https://digitalmoney.digitalhouse.com/api/account', {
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
export function useAccount() {
  const token = useSelector((state: RootState) => state.auth.token)
  const data2 = useSelector((state: RootState) => state.auth.account?.user_id)
  console.log(data2)
  return useQuery({
    queryKey: ['account', token],
    queryFn: () => {
      if (!token) throw new Error('No token')
      return fetchAccount(token)
    },
    enabled: !!token, // solo corre si hay token
  })
}