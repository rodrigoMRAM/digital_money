import Link from 'next/link'
import React from 'react'

const CVUData = () => {
  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-[#201F22] flex text-black gap-10 flex-col px-7'>
        <p className='text-white font-bold'>Agregá tu tarjeta de débito o crédito</p>
        <div className='flex w-full justify-between'>

        <div className='flex items-center gap-5' >
            <Link href="/tarjetas/add">
        <img src='/plusButton.svg' alt=""  width={'34px'}/>

            </Link>
        <p className='text-[#C1FD35] font-bold text-[20px]'>Nueva tarjeta</p>
        </div>
        <img src="/arrowGreen.svg" alt="" />
        </div>
    </div>
  )
}

export default CVUData