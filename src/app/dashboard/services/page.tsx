"use client"
import React, { useState } from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import Data from '../../components/cards/AddCard'
import Recent from '../../components/services/Recent'
import Search from '../../components/inicio/Search'
import { useGoBack } from '../../utils/useGoBack'


export default function page() {
    const [searchText, setSearchText] = useState('')
    const [pasos,  setPasos] = useState(0)
    const goBack = useGoBack('/dashboard/inicio')
    const handleSteps = () => {
        setPasos(pasos + 1)
    }
  return (
    <div className='h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-[90%] mx-auto flex flex-col items-center sm:pt-10 pb-10 gap-4'>
          <div className='flex max-sm:w-[100%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline' onClick={goBack}>Pagar servicios</p>
        </div>
                     {pasos > 0 ?null :<Search searchText={searchText} setSearchText={setSearchText} /> } 

        <Recent searchText={searchText} pasos={pasos} pasosFunction={handleSteps}/>
        </div>
    </div>
  )
}
