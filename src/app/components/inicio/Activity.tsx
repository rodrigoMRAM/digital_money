import React from 'react'

const Activity = () => {
  return (
    <div className='p-10 rounded-[10px] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tu actividad</p>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Transferiste a Rodrigo</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Transferiste a Rodrigo</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between'>
        <p className='font-bold'>Ver toda tu actividad</p>
        <img src="/flecha.svg" alt="" />
        </div>
    </div>
  )
}

export default Activity