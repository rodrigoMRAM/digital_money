"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import { usePathname } from 'next/navigation'

const menuItems = [
  { label: "Inicio", href: "/inicio" },
  { label: "Actividad", href: "/actividad" },
  { label: "Tu perfil", href: "/profile" },
  { label: "Cargar dinero", href: "/depositar" },
  { label: "Pagar Servicios", href: "/services" },
  { label: "Tarjetas", href: "/tarjetas" },
  { label: "Cerrar sesión", href: "", className: "opacity-50" },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const handleMenuToggle = () => setMenuOpen((prev) => !prev)

  return (
    <div>
      <nav className='flex bg-[#201F22] w-full h-[64px] items-center justify-between pt-4 pb-4 px-4'>
        <div>
          <img src='/logo.svg' alt="" width={86} height={33} />
        </div>
        <div className='pointer sm:hidden' onClick={handleMenuToggle}>
          <img src={menuOpen ? "/cross.svg" : "/burger.svg"} alt="" width={32} />
        </div>
        <div className='gap-2 md:flex items-center hidden'>
          <Link href={'/login'} className='flex justify-center items-center w-[99px] h-[40px] border border-[#C1FD35] rounded font-bold text-[#C1FD35]'>Ingresar</Link>
          <Link href={'/login/create'} className='flex justify-center items-center w-[131px] h-[40px] border bg-[#C1FD35] text-black font-bold'>Crear cuenta</Link>
        </div>
      </nav>
      {menuOpen && (
        <div className='absolute right-0 top-16 bg-[#C1FD35] w-[276px] h-[100%] z-50 rounded-b shadow-lg'>
          <div className='w-full h-16 bg-[#201F22]'>
            <div className='text-[#C1FD35] font-bold pl-10 pt-4'>
              <p>Hola,</p>
              <p>Mauricio Brito</p>
            </div>
          </div>
          <ul className="text-black font-normal pt-6 flex flex-col pl-10 gap-2">
            {menuItems.map(item => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`
                    ${pathname === item.href ? 'font-bold' : ''}
                    ${item.className || ''}
                  `}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar