// lib/slices/tarjetasSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface TarjetasState {
  cantidadTarjetas: number
}

const initialState: TarjetasState = {
  cantidadTarjetas: 0,
}

export const tarjetasSlice = createSlice({
  name: 'tarjetas',
  initialState,
  reducers: {
    setCantidadTarjetas: (state, action: PayloadAction<number>) => {
      state.cantidadTarjetas = action.payload
    },
  },
})

export const { setCantidadTarjetas } = tarjetasSlice.actions
export default tarjetasSlice.reducer
