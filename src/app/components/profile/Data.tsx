import React from 'react'

const Data = () => {
  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='text-2xl font-bold'>Tus datos</p>
        <div className='flex justify-between'>
        <div className='flex w-2/5 justify-between max-sm:flex-col'>
        <p>Email</p>
        <p className='opacity-50'>mauriciobrito@digitalhouse.com</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>

        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between max-sm:flex-col'>
            <p>Nombre y apellido</p>
            <p className='opacity-50'>Mauricio Brito</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
<div className='border-1 border-gray-200'></div>
        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between max-sm:flex-col'>
            <p>CUIT</p>
            <p className='opacity-50'>20350269798</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>
        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between max-sm:flex-col'>
            <p>Teléfono</p>
            <p className='opacity-50'>1146730989</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>
        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between max-sm:flex-col'>
            <p>Contraseña</p>
            <p className='flex self-start opacity-50'>******</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>
    </div>
  )
}

export default Data