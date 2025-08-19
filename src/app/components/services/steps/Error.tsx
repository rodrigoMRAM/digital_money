import Link from 'next/link'
import React from 'react'

type props ={
  changeError: () => void
}

const Step2 = ({changeError}:props) => {
  return (
   <div className='flex w-full items-center h-screen flex-col gap-5 '>
     <div className=' bg-black rounded-[8px] w-[90%] px-10 py-10 items-center flex flex-col justify-center'>
         <div className='flex flex-col justify-center items-center text-center'>
             <img src="/error.svg" alt="" className='w-[64px]'/>
             <p className='text-[24px] font-bold pt-5 pb-3 max-sm:text-[20px]'>No encontramos facturas asociadas a este dato</p>
         </div>
         <div className='w-full bg-[#3A393E] h-[1px]'></div>
         <div>
         <p className='text-[16px] w-[400px] max-sm:w-full text-[#CECECE] text-center pt-5 max-sm:text-[12px]'>Revisá el dato ingresado. Si es correcto, es posible que la empresa aún no haya cargado tu factura.</p>
         </div>
     </div>
     <div className='w-[90%] flex justify-end'>
         <Link href={"/dashboard/services"} className='rounded-[10px] text-black font-bold h-[64px] w-[233px] bg-[#C1FD35] shadow-md shadow-black/10 flex justify-center items-center' onClick={changeError}>Revisar dato</Link>
     </div>
     </div>
  )
}

export default Step2