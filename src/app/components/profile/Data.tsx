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
        <div className='flex w-3/5 justify-between max-sm:flex-col'>
          <p>Email</p>
          {editField === 'email' ? (
            <input
            name="email"
            value={form.email}
            onChange={handleChange}
            className="border-[none] border-b-2 px-2 "
            />
          ) : (
            <div className='w-[200px]'>

            <p className='opacity-50'>{data?.email}</p>
            </div>
          )}
        </div>
        <div>
          {editField === 'email' ? (
            <img
            src="/check-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={handleSave}
          /> 
          ) : null}
          {editField === 'email' ? <img
            src="/cancel-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={() => setEditField('')}
          /> : <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('email')}
          />}
          
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* Nombre y apellido */}
      <div className='flex justify-between items-center'>
        <div className='flex w-3/5  justify-between max-sm:flex-col'>
          <p>Nombre y apellido</p>
          {editField === 'name' ? (
            <div className="flex gap-2 w-[200px]">
              <input
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                className="border-[none] border-b-2 px-2 w-[100px]"
              />
              <input
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                className="border-[none] border-b-2 px-2 w-[100px]"
              />
            </div>
          ) : (
            <div className='w-[200px]'>

            <p className='opacity-50'>{data?.firstname + ' ' + data?.lastname}</p>
            </div>
          )}
        </div>
        <div>
          {editField === 'name' ? (
             <img
            src="/check-profile.svg"
            alt=""
           id='aceptar'
            className="cursor-pointer inline w-6"
            onClick={handleSave}
          /> 
          ) : null}
           {editField === 'name' ? <img
            src="/cancel-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={() => setEditField('')}
          /> : <img
            src="/editar.svg"
            alt=""
            id='editar'
            className="cursor-pointer inline"
            onClick={() => setEditField('name')}
          />}
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* CUIT */}
      <div className='flex justify-between items-center'>
        <div className='flex w-3/5 justify-between max-sm:flex-col'>
          <p>CUIT</p>
          {editField === 'dni' ? (
            <input
              name="dni"
              value={form.dni}
              onChange={handleChange}
              className="border-[none] border-b-2 px-2 "
            />
          ) : (
            <div className='w-[200px]'>

            <p className='opacity-50'>{data?.dni}</p>
            </div>
          )}
        </div>
        <div>
          {editField === 'dni' ? (
            <img
            src="/check-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={handleSave}
          /> 
          ) : null}
           {editField === 'dni' ? <img
            src="/cancel-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={() => setEditField('')}
          /> : <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('dni')}
          />}
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* Teléfono */}
      <div className='flex justify-between items-center'>
        <div className='flex w-3/5 justify-between max-sm:flex-col'>
          <p>Teléfono</p>
          {editField === 'phone' ? (
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="border-[none] border-b-2 px-2 "
            />
          ) : (
            <div className='w-[200px]'>
              <p className='opacity-50'>{data?.phone}</p>

            </div>
          )}
        </div>
        <div>
          {editField === 'phone' ? (
            <img
            src="/check-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={handleSave}
          /> 
          ) : null}
           {editField === 'phone' ? <img
            src="/cancel-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={() => setEditField('')}
          /> : <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('phone')}
          />}
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>

      {/* Contraseña */}
      <div className='flex justify-between items-center'>
        <div className='flex w-3/5 justify-between max-sm:flex-col'>
          <p>Contraseña</p>
          {editField === 'password' ? (
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="border-[none] border-b-2 px-2 "
            />
          ) : (
            <div className='w-[200px]'>
              <p className='flex self-start opacity-50'>******</p>

            </div>
          )}
        </div>
        <div>
          {editField === 'password' ? (
            <img
            src="/check-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={handleSave}
          /> 
          ) : null}
           {editField === 'password' ? <img
            src="/cancel-profile.svg"
            alt=""
            className="cursor-pointer inline w-6"
            onClick={() => setEditField('')}
          /> : <img
            src="/editar.svg"
            alt=""
            className="cursor-pointer inline"
            onClick={() => setEditField('password')}
          />}
        </div>
      </div>
      <div className='border-1 border-gray-200'></div>
    </div>
  )
}

export default Data