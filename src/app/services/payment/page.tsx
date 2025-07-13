import React from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import PayService from '@/app/components/services/PayService'

export default function page() {
  return (
    <div className='w-full h-[100%] flex max-sm:flex-col'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full h-[100%] flex flex-col items-center sm:pt-10 pb-10 gap-4'>
          <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline'>Pagar servicios</p>
        </div>
        <PayService/>
        </div>
    </div>
  )
}
