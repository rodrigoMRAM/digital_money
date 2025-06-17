import Link from 'next/link'
import React, { useState } from 'react'


type MyComponentProps = {
  increaseStep: () => void;
};
const Step2 = ({increaseStep}:MyComponentProps) => {
    const [checked, setChecked] = useState(false);
          const [step , setStep]  = useState(0) 
          const [value, setValue] = useState(null)
        const handleChange = (e:any)=>{
            setValue(e.target.value)
        }
    
  return (
    <div className='flex flex-col w-[90%]  gap-4 '>
    <div className=' bg-black rounded-[8px]  px-10 py-10 items-center flex flex-col justify-center'>
        <div className='w-full flex justify-between items-center pb-5'>
            <p className='font-bold text-[#C1FD35] text-[24px]'>Cablevisión</p>
            <p className='max-sm:text-[12px]'>Ver detalles del pago</p>
        </div>
        <div className='w-full bg-[#3A393E] h-[1px]'></div>
        <div className='w-full flex justify-between items-center pt-5'>
<p className='text-[24px] font-bold text-white'>Total a pagar</p>
        <p className='text-[24px] font-bold text-white'>$1.153,75</p>        </div>
    </div>

        <div className='p-10 rounded-[10px] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tus tarjetas</p>
        <div className='flex justify-between items-center max-sm:py-5'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Terminada en 0000</p>
          </div>
          <div className='flex flex-col items-end'>
           <label className="flex items-center gap-3 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="hidden"
        />
      <span className="w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center transition">
        {checked && (
            <span className="w-3 h-3 rounded-full bg-gray-600" />
        )}
      </span>
    </label>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-between items-center max-sm:py-5'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Terminada en 0000</p>
          </div>
          <div className='flex flex-col items-end'>
             <label className="flex items-center gap-3 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="hidden"
        />
      <span className="w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center transition">
        {checked && (
          <span className="w-3 h-3 rounded-full bg-gray-600" />
        )}
      </span>
    </label>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-between items-center max-sm:py-5'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Terminada en 0000</p>
          </div>
          <div className='flex flex-col items-end'>
             <label className="flex items-center gap-3 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={() => setChecked(!checked)}
        className="hidden"
        />
      <span className="w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center transition">
        {checked && (
            <span className="w-3 h-3 rounded-full bg-gray-600" />
        )}
      </span>
    </label>
          </div>
        </div>
  
       
    </div>
    <div className='w-full flex justify-end'>
        <button  className='rounded-[10px] text-black font-bold h-[64px] w-[233px] bg-[#C1FD35] shadow-md shadow-black/10 flex justify-center items-center' onClick={increaseStep}>Pagar</button>
    </div>
    </div>
  )
}

export default Step2