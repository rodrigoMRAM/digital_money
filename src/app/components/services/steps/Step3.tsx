"use client"
import Link from 'next/link'
import React from 'react'

const Step3 = () => {
  return (
    <>
        <div className='w-[90%] h-[150px] bg-[#C1FD35] flex flex-col justify-center gap-10'>
            <div className='flex flex-col justify-center items-center gap-3'>
                <img src="/Check-black.svg" alt="" />
                <p className='text-[24px] text-black font-bold max-sm:text-[16px]'>Ya realizaste tu pago</p>
            </div>
            </div>
            <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-12'>
                <div>
            <p className='text-white'>17 de agosto 2022 a 16:34 hs.</p>
            <p className='text-[#C1FD35] font-bold'>$300</p>
                </div>
           
            <div>
                <p className='text-white'>Para</p>
                <p className='text-[#C1FD35] font-bold text-[20px]'>Cablevisión</p>
            </div>
            <div className='text-white'>
                <p>Tarjeta</p>
                <p>Visa **********4067</p>
            </div>
                
            </div>
            <div className='flex gap-5 w-[90%] justify-end max-sm:flex-col-reverse'>
            <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
            <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
        </div>
            </>
  )
}

export default Step3