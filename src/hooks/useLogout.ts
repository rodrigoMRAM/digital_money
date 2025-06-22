'use client'

import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { logout } from '@/lib/slices/authSlice'
import type { AppDispatch } from '@/lib/store'
import { useRouter } from 'next/navigation'

const logoutRequest = async () => {
  const res = await fetch('https://digitalmoney.digitalhouse.com/api/logout', {
    method: 'POST',
    // credentials: 'include', // si usa cookies
  })

  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message || 'Logout failed')
  }

  return res.json()
}

export function useLogout() {
  const dispatch = useDispatch()
  const router = useRouter()
  return useMutation({
    mutationFn: logoutRequest,
    onSuccess: () => {
      // Limpiar Redux
      dispatch(logout())

      // Si usás localStorage:
      localStorage.removeItem('token')
      router.push('/')
    },
    onError: (err) => {
      console.error('Logout error:', err)
    },
  })
}
