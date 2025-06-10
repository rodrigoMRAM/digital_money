'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useCreateUser } from '@/hooks/useRegister'

const Page = () => {
  const [step, setStep] = useState(1)
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [dni, setDni] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState<string | null>(null)

  const { mutate, isPending } = useCreateUser()

  const handleRegister = () => {
    setError(null)
    if (
      !firstname ||
      !lastname ||
      !dni ||
      !email ||
      !password ||
      !confirmPassword ||
      !phone
    ) {
      setError('Todos los campos son obligatorios')
      return
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }
    mutate(
      {
        firstname,
        lastname,
        dni: Number(dni),
        email,
        password,
        phone,
      },
      {
        onSuccess: (data) =>{
          setStep(2)
          console.log(data)
        } ,
        onError: (err: any) => setError(err.message || 'Error al registrar usuario'),
      }
    )
  }

  return (
    <>
      {step === 1 && (
        <div className='flex flex-col justify-center items-center gap-10 pb-8 pt-8'>
          <p className="font-bold text-xl text-center">Crear cuenta</p>
          <div className='flex gap-10  max-md:w-[90%] max-sm:flex-col items-center'>
            <input
              type="text"
              name="firstname"
              placeholder="Nombre*"
              value={firstname}
              onChange={e => setFirstname(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
            <input
              type="text"
              name="lastname"
              placeholder="Apellido*"
              value={lastname}
              onChange={e => setLastname(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
          </div>
          <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col items-center'>
            <input
              type="text"
              name="dni"
              placeholder="DNI*"
              value={dni}
              onChange={e => setDni(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
            <input
              type="email"
              name="email"
              placeholder="Correo electrónico*"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
          </div>
          <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col items-center'>
            <input
              type="password"
              name="password"
              placeholder="Contraseña*"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
            <input
              type="password"
              name="confirmarContraseña"
              placeholder="Confirmar contraseña*"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
          </div>
          <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col  items-center max-sm:w-[90%]'>
            <input
              type="tel"
              name="phone"
              placeholder="Teléfono*"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
            <button
              onClick={handleRegister}
              disabled={isPending}
              className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0 max-sm:w-[90%]"
            >
              {isPending ? 'Creando...' : 'Crear cuenta'}
            </button>
          </div>
          {error && <p className="text-red-500">{error}</p>}
        </div>
      )}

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
        </div>
      )}
    </>
  )
}

export default Page