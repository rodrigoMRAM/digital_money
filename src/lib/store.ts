// filepath: c:\Users\maciel.rodrigo\Desktop\MisProyectos\project-dh\digital_money_house\src\lib\store.ts
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // solo persiste el slice auth
}

const persistedReducer = persistReducer(persistConfig, authReducer)

export const store = configureStore({
  reducer: {
    auth: persistedReducer,
  },
})

export const persistor = persistStore(store)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch