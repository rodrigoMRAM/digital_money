"use client"
import React from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import Data from '../../components/profile/Data'
import Button from '../../components/profile/Button'
import CVUData from '../../components/profile/CVUData'
import { useGoBack } from '../../utils/useGoBack'

export default function page() {
  const goBack = useGoBack('/dashboard/inicio')
  return (
    <div className='h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full flex flex-col items-center sm:pt-10 pb-10 gap-4'>
          <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline' onClick={goBack}>Perfil</p>
        </div>
        <Data/>
        <Button text={'Gestioná los medios de pago'}/>
        <CVUData/>
        </div>
    </div>
  )
}
