import React from 'react'
import Sidebar from '../components/inicio/Sidebar'
import Data from '../components/cards/AddCard'
import CVUData from '../components/cards/Activity'

export default function page() {
  return (
    <div className='h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full flex flex-col items-center pt-10 pb-10 gap-4'>
        <Data/>
        <CVUData/>
        </div>
    </div>
  )
}
