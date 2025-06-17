"use client"
import React, { useState } from 'react'
import Sidebar from '../components/inicio/Sidebar'
import AvailableMoney from '../components/inicio/AvailableMoney'
import Button from '../components/inicio/Button'
import Search from '../components/inicio/Search'
import Activity from '../components/actividad/Activity'
import Contenido from '../components/actividad/Contenido'
import Filter from '../components/actividad/Filter'

export default function page() {
        const [open , setOpen] = useState(false)
        const toggleOpen = () => setOpen(!open);

  return (
    <div className='h-[100%] w-full flex'>
        <div className='hidden sm:flex'>
        <Sidebar/>
        </div>
        <div className='w-[90%] max-sm:w-full flex flex-col items-center pt-10 pb-10 gap-5'>
            {open ? <Contenido toggleOpen={toggleOpen} open={open}/>: <div className='w-[90%] max-sm:w-[90%] flex flex-col gap-5'>

        <div className='flex w-full gap-5 justify-center'>
            <Search/>
            <Filter/>
        </div>
        <div className='flex w-full items-center'>
            <Activity toggleOpen={toggleOpen} open={open}/>
        </div>
            </div> }
            
        </div>
    </div>
  )
}

