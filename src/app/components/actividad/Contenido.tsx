import Link from 'next/link';
import React from 'react'
import { useTransactionDetail } from '@/hooks/useTransactionDetail'

interface ContenidoProps {
  toggleOpen: () => void;
  open: boolean;
  transactionId: number;
}

const Contenido = ({toggleOpen, open, transactionId}: ContenidoProps) => {
  const { data, isLoading, error } = useTransactionDetail(transactionId)

  if (isLoading) return <p>Cargando...</p>
  if (error) return <p>Error al cargar detalle</p>
  if (!data) return null

  return (
    <div className=' w-[100%] px-10 sm:pt-5 rounded-[8px] flex flex-col gap-5'>
      <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline'>Tu actividad</p>
        </div>
      <div className='bg-[#201F22] w-[100%] h-auto px-10 pt-5 rounded-[8px]'>
        
        <div className='flex items-center justify-between py-5'>
          <div className='flex items-center gap-5'>
            <img src="/check.svg" alt="" width={'27px'} />
            <p className='text-[#C1FD35] font-bold'>Aprobada</p>
          </div>
          <div>
            <p className='font-normal max-sm:hidden'>
              Creada el {new Date(data.dated).toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' })} a {new Date(data.dated).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} hs.
            </p>
          </div>
        </div>
        <div className='w-full h-[1px] border-1 '></div>
        <p className='font-normal text-[12px] mt-3 sm:hidden'>
          Creada el {new Date(data.dated).toLocaleDateString('es-AR', { day: '2-digit', month: 'long', year: 'numeric' })} a {new Date(data.dated).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} hs.
        </p>
        <div className='font-bold py-10 max-sm:py-5 flex flex-col max-sm:gap-3'>
          <div>
            <p>{data.description}</p>
            <p className='text-[#C1FD35] text-[20px]'>${data.amount.toLocaleString('es-AR')}</p>
          </div>

          <div>
            <p>Destino</p>
            <p className='text-[#C1FD35] text-[20px]'>{data.destination ? data.destination : 'Servicios'}</p>
          </div>
          <div>
            <p>Número de operación</p>
            <p className='text-[#C1FD35] text-[20px]'>{data.id}</p>
          </div>
        </div>
      </div>
      <div className='flex gap-5 self-end max-sm:hidden'>
          <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] w-[200px] rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
          <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px] w-[200px] rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
      </div>
      <div className='flex w-full gap-5 flex-col sm:hidden'>
          <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px]  rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
          <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
      </div>
    </div>
  )
}

export default Contenido