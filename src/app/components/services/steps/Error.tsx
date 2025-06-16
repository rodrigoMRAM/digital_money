import Link from 'next/link'
import React from 'react'

const Step2 = () => {
  return (
   <>
     <div className=' bg-black rounded-[8px] w-[90%] px-10 py-10 items-center flex flex-col justify-center'>
         <div className='flex flex-col justify-center items-center'>
             <img src="/error.svg" alt="" className='w-[64px]'/>
             <p className='text-[24px] font-bold pt-5 pb-3'>No encontramos facturas asociadas a este dato</p>
         </div>
         <div className='w-full bg-[#3A393E] h-[1px]'></div>
         <div>
         <p className='text-[16px] w-[400px] text-[#CECECE] text-center pt-5'>Revisá el dato ingresado. Si es correcto, es posible que la empresa aún no haya cargado tu factura.</p>
         </div>
     </div>
     <div className='w-[90%] flex justify-end'>
         <Link href={"/services"} className='rounded-[10px] text-black font-bold h-[64px] w-[233px] bg-[#C1FD35] shadow-md shadow-black/10 flex justify-center items-center'>Revisar dato</Link>
     </div>
     </>
  )
}

export default Step2