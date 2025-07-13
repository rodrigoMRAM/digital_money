"use client"
import { useUserData } from '@/hooks/useUserData'
import { useUpdateUserData } from '@/hooks/useUserDataUpdate'
import React, { useState ,useEffect}  from 'react'

const Data = () => {
    const { data, isLoading, error } = useUserData()
    const updateUser = useUpdateUserData()
     const [editField, setEditField] = useState<string | null>(null)
     
    const [form, setForm] = useState({
    email: data?.email || '',
    firstname: data?.firstname || '',
    lastname: data?.lastname || '',
    dni: data?.dni || '',
    phone: data?.phone || '',
    password: '', // nunca mostrar la real, solo para actualizar
  })

  useEffect(() => {
    if (data) {
      setForm({
        email: data.email,
        firstname: data.firstname,
        lastname: data.lastname,
        dni: data.dni,
        phone: data.phone,
        password: '',
      })
    }
  }, [data])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSave = () => {
  updateUser.mutate({
    ...form,
    dni: Number(form.dni), // <-- conversión aquí
  })
  setEditField(null)
}
  return (
     <div className='p-10 rounded-[10px] w-[90%] bg-white flex text-black gap-2 flex-col px-7'>
      <p className='text-2xl font-bold'>Tus datos</p>

      {/* Email */}
      <div className='flex justify-between items-center'>
        <div className='flex w-2/5 justify-between max-sm:flex-col'>
          <p>Email</p>
          {editField === 'email' ? (
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              className="border px-2 h-10 rounded-[8px]"
            />
          ) : (
            <p className='opacity-50'>{data?.email}</p>
          )}
        </div>
        <div>
          {editField === 'email' ? (
            <button onClick={handleSave} className="text-green-600 font-bold mr-2 cursor-pointer">Guardar</button>
          ) : null}
          <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('email')}
          />
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* Nombre y apellido */}
      <div className='flex justify-between items-center'>
        <div className='flex w-2/5 justify-between max-sm:flex-col'>
          <p>Nombre y apellido</p>
          {editField === 'name' ? (
            <div className="flex gap-2">
              <input
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                className="border px-2 h-10 rounded-[8px]"
              />
              <input
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                className="border px-2 h-10 rounded-[8px]"
              />
            </div>
          ) : (
            <p className='opacity-50'>{data?.firstname + ' ' + data?.lastname}</p>
          )}
        </div>
        <div>
          {editField === 'name' ? (
            <button onClick={handleSave} className="text-green-600 font-bold mr-2 cursor-pointer">Guardar</button>
          ) : null}
          <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('name')}
          />
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* CUIT */}
      <div className='flex justify-between items-center'>
        <div className='flex w-2/5 justify-between max-sm:flex-col'>
          <p>CUIT</p>
          {editField === 'dni' ? (
            <input
              name="dni"
              value={form.dni}
              onChange={handleChange}
              className="border px-2 h-10 rounded-[8px]"
            />
          ) : (
            <p className='opacity-50'>{data?.dni}</p>
          )}
        </div>
        <div>
          {editField === 'dni' ? (
            <button onClick={handleSave} className="text-green-600 font-bold mr-2 cursor-pointer">Guardar</button>
          ) : null}
          <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('dni')}
          />
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* Teléfono */}
      <div className='flex justify-between items-center'>
        <div className='flex w-2/5 justify-between max-sm:flex-col'>
          <p>Teléfono</p>
          {editField === 'phone' ? (
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="border px-2 h-10 rounded-[8px]"
            />
          ) : (
            <p className='opacity-50'>{data?.phone}</p>
          )}
        </div>
        <div>
          {editField === 'phone' ? (
            <button onClick={handleSave} className="text-green-600 font-bold mr-2 cursor-pointer">Guardar</button>
          ) : null}
          <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('phone')}
          />
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* Contraseña */}
      <div className='flex justify-between items-center'>
        <div className='flex w-2/5 justify-between max-sm:flex-col'>
          <p>Contraseña</p>
          {editField === 'password' ? (
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="border px-2 h-10 rounded-[8px]"
            />
          ) : (
            <p className='flex self-start opacity-50'>******</p>
          )}
        </div>
        <div>
          {editField === 'password' ? (
            <button onClick={handleSave} className="text-green-600 font-bold mr-2 cursor-pointer">Guardar</button>
          ) : null}
          <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('password')}
          />
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>
    </div>
  )
}

export default Data