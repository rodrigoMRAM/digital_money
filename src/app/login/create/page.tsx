'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useCreateUser } from '@/hooks/useRegister'

const validateFields = ({
  firstname,
  lastname,
  dni,
  email,
  password,
  confirmPassword,
  phone,
}: {
  firstname: string
  lastname: string
  dni: string
  email: string
  password: string
  confirmPassword: string
  phone: string
}): string | null => {
  // Validar nombre
  if (!firstname.trim()) return 'El nombre es obligatorio'
  if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(firstname)) return 'El nombre no puede tener números ni símbolos'

  // Validar apellido
  if (!lastname.trim()) return 'El apellido es obligatorio'
  if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(lastname)) return 'El apellido no puede tener números ni símbolos'

  // Validar DNI
  if (!dni.trim()) return 'El DNI es obligatorio'
  if (!/^\d{7,8}$/.test(dni)) return 'El DNI debe ser un número de 7 u 8 cifras'

  // Validar email
  if (!email.trim()) return 'El correo electrónico es obligatorio'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'El correo electrónico no es válido'

  // Validar contraseña
  if (!password) return 'La contraseña es obligatoria'
  if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres'

  // Confirmar contraseña
  if (!confirmPassword) return 'Confirmar contraseña es obligatorio'
  if (password !== confirmPassword) return 'Las contraseñas no coinciden'

  // Validar teléfono
  if (!phone.trim()) return 'El teléfono es obligatorio'
  if (!/^\d{6,15}$/.test(phone)) return 'El teléfono debe contener solo números (6 a 15 cifras)'

  return null // Sin errores
}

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
    const validationError = validateFields({
      firstname,
      lastname,
      dni,
      email,
      password,
      confirmPassword,
      phone,
    })
    if (validationError) {
      setError(validationError)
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
        onSuccess: (data) => {
          setStep(2)
          console.log(data)
        },
        onError: (err: any) => setError(err.message || 'Error al registrar usuario'),
      }
    )
  }

  return (
    <>
      {step === 1 && (
        <div className='flex flex-col justify-center items-center gap-10 pb-8 pt-8 bg-black'>
          <p className="font-bold text-xl text-center">Crear cuenta</p>
          <div className='flex gap-10  max-md:w-[90%] max-sm:flex-col items-center'>
            <input
              type="text"
              name="firstname"
              placeholder="Nombre*"
              value={firstname}
              onChange={(e) =>
    setFirstname(e.target.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g, ''))
  }
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
            <input
              type="text"
              name="lastname"
              placeholder="Apellido*"
              value={lastname}
              onChange={(e) =>
    setLastname(e.target.value.replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñ\s]/g, ''))
  }
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
          </div>
          <div className='flex gap-10 max-md:w-[90%]  max-sm:flex-col items-center'>
            <input
              type="text"
              name="dni"
              placeholder="DNI*"
              value={dni}
              onChange={(e) => setDni(e.target.value.replace(/\D/g, ''))} 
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
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              className="w-[360px] h-[64px] bg-white rounded text-black pl-4 max-sm:w-[90%]"
            />
            <button
              onClick={handleRegister}
              disabled={isPending}
              type='submit'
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
            className="w-[360px] h-[64px] rounded-[10px] border border-black px-[20px] gap-[10px] bg-[#C1FD35] flex justify-center items-center text-black font-bold outline-0" id='success-link'>
            Continuar
          </Link>
        </div>
      )}
    </>
  )
}

export default Page