'use client'

import React, { useEffect, useRef, useState } from 'react'
import Navbar from '../components/login/Navbar'
import Footer from '../components/Footer'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useLogin } from '@/hooks/useLogin'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'

const Page = () => {
  const [step, setStep] = useState(1)
  const user = useSelector((state: RootState) => state.auth.user)
  const token = useSelector((state: RootState) => state.auth.token)
  console.log(user, 'uusuairo', token)

  console.log('nueov token: ',token)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const { mutate, isPending } = useLogin()
   const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (step === 1) {
      emailRef.current?.focus()
    } else if (step === 2) {
      passwordRef.current?.focus()
    }
  }, [step])
  const handleNextStep = () => {
    if (!email) {
      setError('Por favor ingresa tu correo')
      return
    }
    setError(null)
    setStep(2)
  }

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault() 
    setError(null)

    mutate(
      { email, password },
      {
        onSuccess: (data) => {
          // console.log(data)
          // Guardar token si lo devuelve, ejemplo:
          // localStorage.setItem('token', data.token)
          router.push('/inicio') // o la ruta que corresponda
        },
        onError: (err: any) => {
          setError(err.message || 'Error al iniciar sesión')
        },
      }
    )
  }

  return (

      
       <div className="flex flex-col items-center justify-center h-full gap-4 sm:justify-start sm:mt-[100px]">
      {step === 1 && (
        <form onSubmit={handleNextStep} className="flex flex-col gap-4">
          <p className="font-bold">¡Hola! Ingresá tu e-mail</p>
          <input
            type="email"
            name="email"
            ref={emailRef}
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-[360px] h-[64px] bg-white rounded text-black pl-4"
          />
          <button
            type="submit"
            className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0"
          >
            Continuar
          </button>
          <Link
            href="/login/create"
            className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#CECECE] flex justify-center items-center text-black font-bold outline-0"
          >
            Crear cuenta
          </Link>
          {error && <p className="text-red-500">{error}</p>}
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <p className="font-bold text-xl">Ingresá tu contraseña</p>
          <input
            type="password"
             ref={passwordRef}
            name="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-[360px] h-[64px] bg-white rounded text-black pl-4 text-2xl"
          />
          <button
            type="submit"
            disabled={isPending}
            className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0"
          >
            {isPending ? 'Ingresando...' : 'Continuar'}
          </button>
          {error && <p className="text-red-500">{error}</p>}
        </form>
      )}
    </div>

  )
}

export default Page
