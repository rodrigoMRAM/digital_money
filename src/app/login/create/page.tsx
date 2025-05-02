'use client'

import React, { useState } from 'react'
import Link from 'next/link'

const Page = () => {
  const [step, setStep] = useState(1)

  const handleNextStep = () => {
    setStep((prev) => prev + 1)
  }

  return (

      <>
      
{step === 1 && (
  <div className='flex flex-col justify-center items-center gap-10 pb-8 pt-8  '>
  <p className="font-bold text-xl text-center">Crear cuenta</p>
<div className='flex gap-10  max-md:w-[90%] max-sm:flex-col items-center'>

  <input
    type="text"
    name="nombre"
    placeholder="Nombre*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />

  <input
    type="text"
    name="apellido"
    placeholder="Apellido*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />

    </div>
    <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col items-center'>

  <input
    type="text"
    name="dni"
    placeholder="DNI*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />

  <input
    type="email"
    name="correo"
    placeholder="Correo electrónico*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />

    </div>
    <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col items-center'>

  <input
    type="password"
    name="contraseña"
    placeholder="Contraseña*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />

  <input
    type="password"
    name="confirmarContraseña"
    placeholder="Confirmar contraseña*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />

    </div>
    <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col  items-center max-sm:w-[90%]'>

  <input
    type="tel"
    name="telefono"
    placeholder="Teléfono*"
    className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
    />
  <button
  onClick={handleNextStep}
  className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0 max-sm:w-[90%]">
    Crear cuenta
  </button>
    </div>

      </div>)}


      {step === 2 && (
      <div className='flex flex-col justify-center items-center gap-10'>
        <h1 className='text-[64px] font-semibold'>Registro Exitoso</h1>
        <img src="/Check.svg" alt="" />
        <div className='w-[507px] text-center'>

        <p className='text-[16px]'>Hemos enviado un correo de confirmación para validar tu email, por favor revisalo para iniciar sesión</p>
        </div>
        <Link
        href='/login'
  className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0">
    Continuar
  </Link>
      </div>)}

      </>
  )
}

export default Page
