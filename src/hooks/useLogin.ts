
import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { login as loginAction } from '@/lib/slices/authSlice'
import { useRouter } from 'next/navigation'

type LoginInput = {
  email: string
  password: string
}

type LoginResponse = {
  token: string
  user: {
    id: number
    firstname: string
    lastname: string
    email: string
  }
}

type AccountResponse = {
  id: number
  user_id: number
  cvu: string
  alias: string
  available_amount: number
}

type UserFullResponse = {
  id: number
  firstname: string
  lastname: string
  dni: number
  email: string
  phone: string
}

const login = async (credentials: LoginInput): Promise<LoginResponse> => {
  const res = await fetch('https://digitalmoney.digitalhouse.com/api/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(credentials),
  })

  if (!res.ok) {
    const error = await res.json()
    let errorMessage = 'Credenciales incorrectas'

    if (error.error === 'invalid credentials') {
      errorMessage = 'Contraseña incorrecta. Vuelve a intentarlo'
    } else if (error.error === 'user not found') {
      errorMessage = 'Usuario inexistente. Vuelve a intentarlo'
    }

    throw new Error(errorMessage)
  }

  return res.json()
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

const fetchUserFull = async (id: number, token: string): Promise<UserFullResponse> => {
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

export function useLogin() {
  const dispatch = useDispatch()
  const router = useRouter()
  return useMutation({
    mutationFn: login,
    onSuccess: async (data) => {
      try {
        const account = await fetchAccount(data.token)
        const userFull = await fetchUserFull(account.user_id, data.token)
        dispatch(loginAction({ ...data, account, user: userFull }))
        router.push('/dashboard/inicio')
      } catch (err) {
        dispatch(loginAction({ ...data }))
      }
    },
  })
}