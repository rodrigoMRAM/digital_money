import React from 'react'

type MyComponentProps = {
  increaseStep: () => void;
};

const Step1 = ({increaseStep}: MyComponentProps) => {
  return (
    <div className=' bg-[#201F22] rounded-[8px] w-[90%] px-10 py-10'>
         <p className='font-bold text-[#C1FD35] pb-5'>Número de cuenta sin el primer 2</p>
         <div className='flex flex-col gap-3'>

         <input type="text" className='bg-white w-[475px] h-[64px] rounded-[10px]'/>
         <p className='text-[12px] '>Son 11 números sin espacios, sin el “2” inicial. Agregá ceros adelante si tenés menos. </p>
         </div>
         <div className='flex w-full justify-end'>
             <button className='w-[200px] h-[64px] rounded-[10px] bg-[#C1FD35] text-black flex justify-center font-bold items-center' onClick={increaseStep}>Continuar</button>
         </div>
     </div>
  )
}

export default Step1