import React from 'react'
import Logo from '../../assets/logo.svg'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='flex bg-[#C1FD35] w-full h-[64px] items-center justify-between pt-4 pb-4 px-4'>
        <div>
            <Link
            href='/'>
        <img src='/logo_black.svg' alt="" width={'86px'} height={'33px'}/>
            </Link>
        </div>       
        </nav>
  )
}

export default Navbar