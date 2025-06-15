import React from 'react'
import Sidebar from '../components/inicio/Sidebar'
import Section from '../components/depositar/Section'
import SelectCard from '../components/depositar/SelectCard'

export default function page() {
  return (
    <div className='w-full h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-[100%] max-sm:w-[100%] flex flex-col items-center pt-10 pb-10 gap-4'>
        <Section/>
        {/* <SelectCard/> */}
        </div>

    </div>
  )
}

