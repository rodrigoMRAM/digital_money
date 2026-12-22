import Link from 'next/link';
import React from 'react'
import type { NavigationButtonProps } from '@/types/components';


const Button = ({text, url}:NavigationButtonProps) => {
  return (<>
  <Link href={url} className='w-[48%] max-sm:w-[100%] h-[106px] rounded-[10px] bg-[#C1FD35] flex items-center justify-center shadow-md shadow-black/10'>
    <div >
        <p className='text-black font-bold text-2xl'>{text}</p>
    </div>
  </Link>
  </>

  )
}

export default Button