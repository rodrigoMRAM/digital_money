import React from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import PayService from '@/app/components/services/PayService'

export default function page() {
  return (
    <div className='w-full h-[100%] flex max-sm:flex-col'>
        <div className='hidden sm:block'>
        <Sidebar/>
        </div>
        <div className='w-full h-[100%] flex flex-col items-center pt-10 pb-10 gap-4'>
        <PayService/>
        </div>
    </div>
  )
}
