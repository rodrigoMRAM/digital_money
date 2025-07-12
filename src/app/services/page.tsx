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
        <div className='w-[90%] mx-auto flex flex-col items-center pt-10 pb-10 gap-4'>
                      <Search searchText={searchText} setSearchText={setSearchText} />

        <Recent/>
        </div>
    </div>
  )
}
