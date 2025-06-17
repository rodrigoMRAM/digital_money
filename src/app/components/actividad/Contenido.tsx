import Link from 'next/link';
import React from 'react'
interface abierto{
    toggleOpen: () => void;
    open: boolean;
}
const Contenido = ({toggleOpen, open}:abierto) => {
  return (
    <div className=' w-[100%] px-10 pt-5 rounded-[8px] flex flex-col gap-5'>
        
    <div className='bg-[#201F22] w-[100%] h-auto px-10 pt-5 rounded-[8px]'>
        <div className='flex items-center justify-between py-5'>
            <div className='flex items-center gap-5'>

        <img src="/check.svg" alt="" width={'27px'} />
        <p className='text-[#C1FD35] font-bold'>Aprobada</p>
            </div>
            <div>

        <p className='font-normal max-sm:hidden'>Creada el 17 de agosto 2022 a 16:34 hs.</p>
            </div>
        </div>
        <div className='w-full h-[1px] border-1 '></div>
        <p className='font-normal text-[12px] mt-3 sm:hidden'>Creada el 17 de agosto 2022 a 16:34 hs.</p>
        <div className='font-bold py-10 max-sm:py-5 flex flex-col max-sm:gap-3'>
        <div>

        <p>Transferencia de dinero</p>
        <p className='text-[#C1FD35] text-[20px]'>$1.266,57</p>
        </div>
        <div>

        <p>Le transferiste a</p>
        <p className='text-[#C1FD35] text-[20px]'>Rodrigo Vaccaro</p>
        </div>
        <div>

        <p>Número de operación</p>
        <p className='text-[#C1FD35] text-[20px]'>27903047281</p>
        </div>
        </div>
        </div>
        <div className='flex gap-5 self-end max-sm:hidden'>
            <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] w-[200px] rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
            <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px] w-[200px] rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
        </div>
        <div className='flex w-full gap-5 flex-col'>
            <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px]  rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
            <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
        </div>
    </div>
  )
}

export default Contenido