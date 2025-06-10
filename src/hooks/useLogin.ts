'use client'

import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { login as loginAction } from '@/lib/slices/authSlice'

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
    throw new Error(error.message || 'Login failed')
  }

  return res.json()
}

export function useLogin() {
  const dispatch = useDispatch()

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      dispatch(loginAction(data))
    },
  })
}
