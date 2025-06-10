"use client"
import Link from 'next/link'
import React from 'react'

interface NavbarProps {
  logo: string;
  bgColor: string;
}

const Navbar = () => {
  return (
    <nav className='flex bg-[#201F22] w-full h-[64px] items-center justify-between pt-4 pb-4 px-4'>
        <div>
        <img src='/logo.svg' alt="" width={'86px'} height={'33px'} />
        </div>
        <div className='gap-2 flex items-center'>
            <Link href={'/login'} className='flex justify-center items-center w-[99px] h-[40px] border border-[#C1FD35] rounded font-bold text-[#C1FD35]'>Ingresar</Link>
            <Link href={'/login/create'} className='flex justify-center items-center w-[131px] h-[40px] border bg-[#C1FD35] text-black font-bold  '>Crear cuenta</Link>
        </div>

        
        
        </nav>
  )
}

export default Navbar