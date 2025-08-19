"use client"

import React, { useState } from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import Data from '../../components/cards/AddCard'
import Activity from '../../components/cards/Activity'
import { useGoBack } from '../../utils/useGoBack'

export default function page() {
  const [cantidadTarjetas, setCantidadTarjetas] = useState(0)
  const goBack = useGoBack('/dashboard/inicio')
  return (
    <div className='w-full h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full flex flex-col items-center sm:pt-10 pb-10 gap-4'>
          <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline' onClick={goBack}>Tarjetas</p>
        </div>
        <Data cantidadTarjetas={cantidadTarjetas}/>
        <Activity cantidadTarjetas={setCantidadTarjetas}/>
        </div>
    </div>
  )
}
