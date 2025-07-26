// lib/store.ts
import { configureStore, combineReducers } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import tarjetasReducer from './slices/tarjetasSlice'


// Configuración de persistencia
const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // Solo persistimos el slice 'auth'
}

// Combinación de reducers
const rootReducer = combineReducers({
  auth: authReducer,
   tarjetas: tarjetasReducer,
})

// Reducer persistido
const persistedReducer = persistReducer(persistConfig, rootReducer)

// Configuración del store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignorar acciones no serializables de redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

// Persistor
export const persistor = persistStore(store)

// Tipos para usar en toda la app
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
