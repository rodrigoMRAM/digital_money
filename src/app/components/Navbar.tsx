"use client"
import Link from 'next/link'
import React, { useState } from 'react'

interface NavbarProps {
  logo: string;
  bgColor: string;
}

const Navbar = () => {
   const [menuOpen, setMenuOpen] = useState(false)

  const handleMenuToggle = () => setMenuOpen((prev) => !prev)
  return (
    <div>

    <nav className='flex bg-[#201F22] w-full h-[64px] items-center justify-between pt-4 pb-4 px-4'>
        <div>
        <img src='/logo.svg' alt="" width={'86px'} height={'33px'} />
        </div>
        <div className='pointer sm:hidden' onClick={handleMenuToggle}>
          <img src={menuOpen ? "/cross.svg" : "/burger.svg"} alt=""  width={'32px'}/>
        </div>
        
        <div className='gap-2 md:flex items-center hidden'>
            <Link href={'/login'} className='flex justify-center items-center w-[99px] h-[40px] border border-[#C1FD35] rounded font-bold text-[#C1FD35]'>Ingresar</Link>
            <Link href={'/login/create'} className='flex justify-center items-center w-[131px] h-[40px] border bg-[#C1FD35] text-black font-bold  '>Crear cuenta</Link>
        </div>

        
        
        </nav>
        {menuOpen && (
        <div className='absolute right-0 bg-[#C1FD35] w-[276px] h-[100%] z-50'>
          <div className='w-full h-16 bg-[#201F22]'>
            <div className='text-[#C1FD35] font-bold pl-10'>

            <p>Hola,</p>
            <p>Mauricio Brito</p>
            </div>
          </div>
          <ul className="text-black font-normal pt-10 flex flex-col pl-10 gap-2">
            <li><Link href="/inicio">Inicio</Link></li>
            <li><Link href="">Actividad</Link></li>
            <li><Link href="/profile">Tu perfil</Link></li>
            <li><Link href="/depositar">Cargar dinero</Link></li>
            <li><Link href="/services">Pagar Servicios</Link></li>
            <li><Link href="/tarjetas">Tarjetas</Link></li>
            <li><Link href="" className='opacity-50'>Cerrar sesión</Link></li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar