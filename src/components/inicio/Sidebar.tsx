'use client'

import { useLogout } from '@/hooks/useLogout'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Sidebar = () => {
  const pathname = usePathname()
   const logout = useLogout() 
  const links = [
    { href: '/dashboard/inicio', label: 'Inicio' },
    { href: '/dashboard/actividad', label: 'Actividad', id:'actividad-link' },
    { href: '/dashboard/profile', label: 'Tu perfil', id: 'profile-link' },
    { href: '/dashboard/depositar', label: 'Cargar dinero' , id: 'depositar-link' },
    { href: '/dashboard/services', label: 'Pagar Servicios', id:'services-link' },
    { href: '/dashboard/tarjetas', label: 'Tarjetas', id:'tarjetas-link' },
  ]

  
  return (
    <div className="bg-[#C1FD35] w-[276px] h-full">
      <ul className="text-black font-normal pt-10 flex flex-col pl-10 gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              id={link.id}
              className={`${
                pathname === link.href ? 'font-bold' : 'font-normal'
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <button onClick={() => logout.mutate()} className="cursor-pointer opacity-50 " id="logout-button">
            Cerrar sesión
          </button>
        </li>
      </ul>
    </div>
  )
}



export default Sidebar
