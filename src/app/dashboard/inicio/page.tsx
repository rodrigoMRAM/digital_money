"use client"
import React, { useState } from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import AvailableMoney from '../../components/inicio/AvailableMoney'
import Button from '../../components/inicio/Button'
import Activity from '../../components/inicio/Activity'
import Search from '../../components/inicio/Search'

export default function page() {
      const [searchText, setSearchText] = useState('')
  
  return (
    <div className='w-full h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-[100%]  max-sm:w-[100%] flex flex-col items-center sm:pt-10 pb-10 gap-4'>
        <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline'>Inicio</p>
        </div>
        <AvailableMoney/>
        <div className='flex w-[90%]  items-center justify-between max-sm:flex-col max-sm:gap-5'>

        <Button url={'/dashboard/depositar'} text={'Cargar dinero'}/>
        <Button url={'/dashboard/services'} text={'Pago de servicios'}/>
        </div>
        <div className='w-full max-sm:w-[90%] flex justify-center'>
                                 <Search searchText={searchText} setSearchText={setSearchText} />

        </div>
        <div className='w-[90%]'>
            <Activity/>
        </div>
        </div>
    </div>
  )
}

