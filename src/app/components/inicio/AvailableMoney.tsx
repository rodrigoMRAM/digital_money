"use client"
import { useAccount } from '@/hooks/userDataBank'
import Link from 'next/link'
import React from 'react'

const AvailableMoney = () => {

    const { data, isLoading, error } = useAccount()
  return (
    <div className='w-[90%] bg-black h-60 rounded-[8px]'>
        <div className='flex justify-end gap-4 pt-8 pr-10'>

        <Link href="/dashboard/tarjetas" className='underline'>Ver tarjetas</Link>
        <Link href="/dashboard/depositar/cvu" className='underline'>Ver CVU</Link>
        </div>
        <div className='flex flex-col  w-fit pl-8 gap-2'>
            <p className='font-bold'>Dinero disponible</p>
            <div className='border-2 flex justify-center items-center h-[74px] px-2' style={{borderColor:'#C1FD35',borderRadius: '100px'}}>
                <p className='font-bold text-4xl'>$ {Number(data?.available_amount).toFixed(2).replace('.', ',')}
</p>
            </div>
        </div>
        </div>
  )
}

export default AvailableMoney