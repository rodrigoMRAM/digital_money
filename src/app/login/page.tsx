'use client'

import React, { useState } from 'react'
import Navbar from '../components/login/Navbar'
import Footer from '../components/Footer'
import Link from 'next/link'

const Page = () => {
  const [step, setStep] = useState(1)

  const handleNextStep = () => {
    setStep((prev) => prev + 1)
  }

  return (

      
      <div className="flex flex-col items-center justify-center h-full gap-4 sm:justify-start sm:mt-[100px]">
        {step === 1 && (
          <>
            <p className="font-bold">¡Hola! Ingresá tu e-mail</p>
            <input
              type="email"
              name="email"
              placeholder='Corre electrónico'
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4"
            />
            <button
              onClick={handleNextStep}
              className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0"
            >
              Continuar
            </button>
            <Link
            href='/login/create'
              className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#CECECE] flex justify-center items-center text-black font-bold outline-0"
            >
              Crear cuenta
            </Link>
          </>
        )}

        {step === 2 && (
          <>
            <p className="font-bold text-xl">Ingresá tu contraseña</p>
            <input
              type="password"
              name="password"
              placeholder='Contraseña'
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 text-2xl"
            />
            <button
              className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0 "
            >
              Continuar
            </button>
          </>
        )}
      </div>

  )
}

export default Page
