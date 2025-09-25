"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'
import { useLogout } from '@/hooks/useLogout'
const menuItems = [
  { label: "Inicio", href: "/dashboard/inicio" },
  { label: "Actividad", href: "/dashboard/actividad" },
  { label: "Tu perfil", href: "/dashboard/profile" },
  { label: "Cargar dinero", href: "/dashboard/depositar" },
  { label: "Pagar Servicios", href: "/dashboard/services" },
  { label: "Tarjetas", href: "/dashboard/tarjetas" },
  { label: "Cerrar sesión", href: "/", className: "opacity-50", isLogout: true },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const user = useSelector((state: RootState) => state.auth.user)
  const handleMenuToggle = () => setMenuOpen((prev) => !prev)
  const logout = useLogout()
  return (
    <div>
      <nav className='flex bg-[#201F22] w-full h-[64px] items-center justify-between pt-4 pb-4 px-4'>
        <div>
          <img src='/logo.svg' alt="" width={86} height={33} />
        </div>
        {user && (
  <div className='pointer sm:hidden' onClick={handleMenuToggle}>
    <img src={menuOpen ? "/cross.svg" : "/burger.svg"} alt="" width={32} />
  </div>
)}

{!user && pathname === '/' && (
  <div className='gap-2 flex sm:hidden'>
    <Link href='/login' className='flex justify-center items-center w-[99px] h-[40px] border border-[#C1FD35] rounded font-bold text-[#C1FD35]'>
      Ingresar
    </Link>
    <Link href='/login/create' className='flex justify-center items-center w-[131px] h-[40px] border bg-[#C1FD35] text-black font-bold'>
      Crear cuenta
    </Link>
  </div>
)}

        {user?.firstname ?<> <div className='gap-2 md:flex items-center hidden'><div className='w-[43px] h-[43px] bg-[#C1FD35] rounded-[12px] flex justify-center items-center'><p className='text-black font-bold text-[20px] '>{user.firstname.charAt(0).toUpperCase()+user.lastname.charAt(0).toUpperCase()}</p></div><p className='font-bold text-[16px] capitalize'>Hola, <Link href='/dashboard/inicio'>{user.firstname + ' ' +user.lastname}</Link></p></div></> :<div className='gap-2 md:flex items-center hidden'>
          <Link href={'/login'} className='flex justify-center items-center w-[99px] h-[40px] border border-[#C1FD35] rounded font-bold text-[#C1FD35]'>Ingresar</Link>
          <Link href={'/login/create'} className='flex justify-center items-center w-[131px] h-[40px] border bg-[#C1FD35] text-black font-bold'>Crear cuenta</Link>
        </div>}
        
      </nav>
      {menuOpen && (
  <div className='absolute right-0 top-16 bg-[#C1FD35] w-[276px] h-full z-50 rounded-b shadow-lg'>
    {user ? (
      <>
        <div className='w-full h-16 bg-[#201F22]'>
          <div className='text-[#C1FD35] font-bold pl-10 pt-4'>
            <p>Hola,</p>
            <p>{user.firstname} {user.lastname}</p>
          </div>
        </div>
        <ul className="text-black font-normal pt-6 flex flex-col pl-10 gap-2">
          {menuItems.map(item => (
            <li key={item.label}>
              {item.isLogout ? (
                <button
                        onClick={() => {
                  logout.mutate()
                  setMenuOpen(false) 
                }}
                  className={`text-left bg-transparent border-0 p-0 cursor-pointer ${item.className || ''}`}
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)} 
                  className={`${pathname === item.href ? 'font-bold' : ''} ${item.className || ''}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </>
    ) : (
      <div className='flex flex-col gap-2 p-6'>
        <Link href={'/login'} className='flex justify-center items-center w-full h-[40px] border border-[#201F22] rounded font-bold text-[#201F22] bg-white'>
          Ingresar
        </Link>
        <Link href={'/login/create'} className='flex justify-center items-center w-full h-[40px] bg-[#201F22] text-[#C1FD35] font-bold rounded'>
          Crear cuenta
        </Link>
      </div>
    )}
  </div>
)}

    </div>
  )
}

export default Navbar