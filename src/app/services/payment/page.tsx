import React from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import PayService from '@/app/components/services/PayService'

export default function page() {
  return (
    <div className='h-[100%] flex'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full  flex flex-col items-center pt-10 pb-10 gap-4'>
        <PayService/>
        </div>
    </div>
  )
}
