"use client"
import React, { useState } from 'react'

interface props  {
    toggleOpen : () => void;
    open : boolean;
}

const Activity = ({toggleOpen,open}:props) => {
    const handleToggle = ()=>{
        toggleOpen()
    }

  return (
    <>
    {open ? '': <div className='p-10 rounded-[10px] w-[100%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tu actividad</p>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p onClick={handleToggle}>Transferiste a Rodrigo</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Transfereriste a Consorcio</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Ingresaste dinero</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-center'>
            <p>1 2 3 4 5 6 7 8</p>
        </div>
       
    </div>}
    </>
    
  )
}

export default Activity