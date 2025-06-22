// lib/slices/authSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

type AuthState = {
  token: string | null
  user: {
    id: number
    email: string
    firstname: string
    lastname: string
  } | null
  account?: {
    id: number
    user_id: number
    cvu: string
    alias: string
    available_amount: number
  } | null
}

const initialState: AuthState = {
  token: null,
  user: null,
  account: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
 reducers: {
    login(state, action: PayloadAction<{ token: string; user: AuthState['user']; account?: AuthState['account'] }>) {
      state.token = action.payload.token
      state.user = action.payload.user
      state.account = action.payload.account || null
    },
    logout(state) {
      state.token = null
      state.user = null
    },
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
