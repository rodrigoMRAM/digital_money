import React from 'react'
import Sidebar from '../components/inicio/Sidebar'
import AvailableMoney from '../components/inicio/AvailableMoney'
import Button from '../components/inicio/Button'
import Search from '../components/inicio/Search'
import Activity from '../components/inicio/Activity'

export default function page() {
  return (
    <div className='h-[100%] flex'>
        <div>
        <Sidebar/>
        </div>
        <div className='w-full flex flex-col items-center pt-10 pb-10 gap-4'>
        <AvailableMoney/>
        <div className='flex w-[90%]  items-center justify-between '>

        <Button text={'Cargar dinero'}/>
        <Button text={'Pago de servicios'}/>
        </div>
        <div className='w-[90%]'>
            <Search/>
        </div>
        <div className='w-[90%]'>
            <Activity/>
        </div>
        </div>
    </div>
  )
}
