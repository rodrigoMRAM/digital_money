import React from 'react'
import Sidebar from '../components/inicio/Sidebar'
import Data from '../components/profile/Data'
import Button from '../components/profile/Button'
import CVUData from '../components/profile/CVUData'

export default function page() {
  return (
    <div className='h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full flex flex-col items-center pt-10 pb-10 gap-4'>
        <Data/>
        <Button text={'Gestioná los medios de pago'}/>
        <CVUData/>
        </div>
    </div>
  )
}
