"use client"
import Link from 'next/link'
import React from 'react'
type TransactionResponse = {
  id: number;
  account_id: number;
  type: string;
  amount: number;
  dated: string;
};



type Step3Props = {
  service: TransactionResponse | null;
  cardNumber: number;
  datos: any; // Puedes ajustar el tipo según lo que necesites
};
const Step3 = ({service, cardNumber, datos}:Step3Props) => {

    console.log(cardNumber, 'service in step3')

    const fechaOriginal = "2025-07-30T00:12:12.818Z";

const fechaFormateada = new Date(fechaOriginal).toLocaleString('es-AR', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'America/Argentina/Buenos_Aires'
});

const final = `${fechaFormateada} hs`;
  return (
    <>
        <div className='w-[90%] h-[150px] bg-[#C1FD35] flex flex-col justify-center gap-10 max-sm:w-[100%]'>
            <div className='flex flex-col justify-center items-center gap-3'>
                <img src="/Check-black.svg" alt="" />
                <p className='text-[24px] text-black font-bold max-sm:text-[16px]'>Ya realizaste tu pago</p>
            </div>
            </div>
            <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-12 max-sm:w-[100%]'>
                <div>
            <p className='text-white'>{final}</p>
            <p className='text-[#C1FD35] font-bold'>${service?.amount}</p>
                </div>
           
            <div>
                <p className='text-white'>Para</p>
                <p className='text-[#C1FD35] font-bold text-[20px]'>{datos.name}</p>
            </div>
            <div className='text-white'>
                <p>Tarjeta</p>
                <p>{Number.isNaN(cardNumber) ? 'Dinero en cuenta' : <>Visa **********{cardNumber}</>}</p>
            </div>
                
            </div>
            <div className='flex gap-5 w-[90%] justify-end max-sm:flex-col-reverse max-sm:w-[100%]'>
            <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
            <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
        </div>
            </>
  )
}

export default Step3