import Link from 'next/link'
import React from 'react'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import { setCantidadTarjetas } from '@/lib/slices/tarjetaSlice'

interface props {
  cantidadTarjetas: number;
}
const CVUData = ({cantidadTarjetas}:props) => {
   const dispatch = useDispatch()
  const router = useRouter()

    const handleClick = () => {
    dispatch(setCantidadTarjetas(cantidadTarjetas)) // o lo que corresponda
    router.push('/dashboard/tarjetas/add')
  }
  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-[#201F22] flex text-black gap-10 flex-col px-7'>
        <p className='text-white font-bold'>Agregá tu tarjeta de débito o crédito</p>
        <div className='flex w-full justify-between cursor-pointer' onClick={handleClick} id="add-card-button">

        <div className='flex items-center gap-5' >
            <div>
        <img src='/plusButton.svg' alt=""  width={'34px'}/>

            </div>
        <p className='text-[#C1FD35] font-bold text-[20px]'>Nueva tarjeta</p>
        </div>
        <img src="/arrowGreen.svg" alt="" />
        </div>
    </div>
  )
}

export default CVUData