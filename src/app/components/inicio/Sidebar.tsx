import Link from 'next/link'
import React from 'react'

const Sidebar = () => {
  return (
    <div className='bg-[#C1FD35] w-[276px] h-[100%] '>
        <ul className="text-black font-normal pt-10 flex flex-col pl-10 gap-2">
            <li><Link href="/inicio">Inicio</Link></li>
            <li> <Link href="/actividad">Actividad</Link></li>
            <li><Link href="/profile">Tu perfil</Link></li>
            <li><Link href="">Cargar dinero</Link></li>
            <li><Link href="">Pagar Servicios</Link></li>
            <li><Link href="/tarjetas">Tarjetas</Link></li>
            <li><Link href="" className='opacity-50'>Cerrar sesión</Link></li>            
        </ul>
        </div>
  )
}

export default Sidebar