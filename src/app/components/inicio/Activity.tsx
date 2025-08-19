"use client"
import { useTransactionList } from '@/hooks/useTransactionList'
import Link from 'next/link'
import React from 'react'

const Activity = () => {
  const { data, isLoading, error } = useTransactionList()

//   const fecha = new Date(data?.dated);
// const diasSemana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
// const diaSemana = diasSemana[fecha.getDay()];
  
  return (
    <div className='p-10 rounded-[10px] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tu actividad</p>
        <div className='w-full h-[1px] bg-[#3A393E]'></div>

     {data?.slice(0, 10).map((transaction) => {
  const fecha = new Date(transaction.dated)
  const diasSemana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
  const diaSemana = diasSemana[fecha.getDay()]
  return (
    <React.Fragment key={transaction.id}>
      <div className='flex justify-between'>
        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>{transaction.description ? transaction.description : transaction.type}</p>
        </div>
        <div className='flex flex-col items-end'>
          <p>-$ {transaction.amount}</p>
          <p className='opacity-40'>{diaSemana}</p>
        </div>
      </div>
      <div className='w-full h-[1px] bg-[#3A393E]'></div>
    </React.Fragment>
  )
})}

       
        
        <div className='flex justify-between'>
          <Link href='/dashboard/actividad'>
        <p className='font-bold'>Ver toda tu actividad</p>
        </Link>
        <Link href='/dashboard/actividad'>
        
        <img src="/flecha.svg" alt="" />
        </Link>

        </div>
    </div>
  )
}

export default Activity