import React from 'react'

const Data = () => {
  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-white flex text-black gap-2 flex-col px-7'>
        <p>Tus datos</p>
        <div className='flex justify-between'>
        <div className='flex w-2/5 justify-between'>
        <p>Email</p>
        <p>mauriciobrito@digitalhouse.com</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>

        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between'>
            <p>Nombre y apellido</p>
            <p>Mauricio Brito</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
<div className='border-1 border-gray-200'></div>
        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between'>
            <p>CUIT</p>
            <p>20350269798</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>
        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between'>
            <p>Teléfono</p>
            <p>1146730989</p>
        </div>
        <div>
        <img src="/editar.svg" alt="" />
        </div>
        </div>
        <div className='border-1 border-gray-200'></div>
        <div className='flex justify-between'>
            <div className='flex w-2/5 justify-between'>
            <p>Contraseña</p>
            <p className='flex self-start'>******</p>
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