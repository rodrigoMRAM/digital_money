'use client'

import { useLogout } from '@/hooks/useLogout'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Sidebar = () => {
  const pathname = usePathname()
   const logout = useLogout() 
  const links = [
    { href: '/inicio', label: 'Inicio' },
    { href: '/actividad', label: 'Actividad' },
    { href: '/profile', label: 'Tu perfil' },
    { href: '/depositar', label: 'Cargar dinero' },
    { href: '/services', label: 'Pagar Servicios' },
    { href: '/tarjetas', label: 'Tarjetas'},
  ]

  return (
    <div className="bg-[#C1FD35] w-[276px] h-full">
      <ul className="text-black font-normal pt-10 flex flex-col pl-10 gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`${
                pathname === link.href ? 'font-bold' : 'font-normal'
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <button onClick={() => logout.mutate()} className="cursor-pointer opacity-50 ">
            Cerrar sesión
          </button>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
