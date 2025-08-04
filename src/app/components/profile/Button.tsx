import Link from 'next/link';
import React from 'react'
import { ButtonProps } from '@/app/interfaces/interfaces';


const Button = ({text}:ButtonProps) => {
  return (
    <div className='w-[90%] h-[106px] rounded-[10px] bg-[#C1FD35] flex items-center justify-center px-7'>
      <Link href={'/tarjetas'} className='w-full' id='medios-pago-link'>
        <div className='flex w-full justify-between'>
        <p className='text-black font-bold text-2xl'>{text}</p>
        <img src='/flecha.svg' alt="" />
        </div>
    </Link>    
    </div>

  )
}

export default Button