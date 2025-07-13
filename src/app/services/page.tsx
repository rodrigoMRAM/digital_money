"use client"
import React, { useState } from 'react'
import Sidebar from '../components/inicio/Sidebar'
import Data from '../components/cards/AddCard'
import Recent from '../components/services/Recent'
import Search from '../components/inicio/Search'

export default function page() {
    const [searchText, setSearchText] = useState('')
  return (
    <div className='h-screen flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-[90%] mx-auto flex flex-col items-center sm:pt-10 pb-10 gap-4'>
          <div className='flex max-sm:w-[100%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline'>Pagar servicios</p>
        </div>
                      <Search searchText={searchText} setSearchText={setSearchText} />

        <Recent/>
        </div>
    </div>
  )
}
