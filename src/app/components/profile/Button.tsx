import Link from 'next/link';
import React from 'react'
import { ButtonProp } from '@/app/interfaces/interfaces';


const Button = ({text}:ButtonProp) => {
  return (
    <div className='w-[90%] h-[106px] rounded-[10px] bg-[#C1FD35] flex items-center justify-center px-7'>
      <Link href={'/dashboard/tarjetas'} className='w-full' id='medios-pago-link'>
        <div className='flex w-full justify-between'>
        <p className='text-black font-bold text-2xl'>{text}</p>
        <img src='/flecha.svg' alt="" />
        </div>
    </Link>    
    </div>

  )
}

export default Button