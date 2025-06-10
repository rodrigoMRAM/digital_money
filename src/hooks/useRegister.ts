// hooks/useCreateUser.ts
'use client'

import { useMutation } from '@tanstack/react-query'

type CreateUserInput = {
  dni: number
  email: string
  firstname: string
  lastname: string
  password: string
  phone: string
}

const createUser = async (userData: CreateUserInput) => {
  const response = await fetch('https://digitalmoney.digitalhouse.com/api/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || 'Error creating user')
  }

  return response.json()
}

export function useCreateUser() {
  return useMutation({
    mutationFn: createUser,
  })
}
