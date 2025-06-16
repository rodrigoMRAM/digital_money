import React from 'react'

const Activity = () => {
  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold max-sm:pb-3'>Tus tarjetas</p>
        <div className='w-full h-[1px] none max-sm:bg-[#EEEAEA] max-sm:block'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3 py-5'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Terminada en 0000</p>
          </div>
          <div className='flex flex-col items-end'>
            <a href="" className='font-bold'>Eliminar</a>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3 py-5'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Terminada en 0000</p>
          </div>
          <div className='flex flex-col items-end'>
            <a href="" className='font-bold'>Eliminar</a>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3 py-5'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35] '></div>
          <p>Terminada en 0000</p>
          </div>
          <div className='flex flex-col items-end'>
            <a href="" className='font-bold'>Eliminar</a>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
       
    </div>
  )
}

export default Activity