"use client"
import React from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import Section from '../../components/depositar/Section'
import SelectCard from '../../components/depositar/SelectCard'
import { useGoBack } from '../../utils/useGoBack'

export default function page() {
  const goBack = useGoBack('/dashboard/inicio')
  return (
    <div className='w-full h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-[100%] max-sm:w-[100%] flex flex-col items-center sm:pt-10 pb-10 gap-4'>
          <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline' onClick={goBack}>Cargar dinero</p>
        </div>
        <Section/>
        {/* <SelectCard/> */}
        </div>

    </div>
  )
}

