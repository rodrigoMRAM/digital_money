"use client"
import Link from 'next/link'
import React, { useState } from 'react'

const SelectCard = () => {
      const [checked, setChecked] = useState(false);
      const [step , setStep]  = useState(0) 
      const [value, setValue] = useState(null)
      const increaseStep =()=>{
        setStep( step+ 1)
      }
    const handleChange = (e:any)=>{
        setValue(e.target.value)
    }
  return (
    <>
    {step === 0 && <>
    <div className='p-10 rounded-[10px] w-[90%] bg-[#201F22] flex text-black gap-10 flex-col px-12'>
        <p className='text-[#C1FD35] font-bold text-[24px]'>Seleccionar tarjeta</p>
        <div className='p-10 rounded-[10px] w-[100%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tus tarjetas</p>
        <div className='flex justify-between items-center'>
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
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between items-center'>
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
        <div className='w-full h-[1px] bg-[#3A393E]'></div>
        <div className='flex justify-between items-center'>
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
        <div className='flex w-full justify-between'>

        <div className='flex items-center gap-5' >
            <Link href="/tarjetas/add">
        <img src='/plusButton.svg' alt=""  width={'34px'}/>

            </Link>
        <p className='text-[#C1FD35] font-bold'>Nueva tarjeta</p>
        </div>
        <button className='w-[233px] h-[64px] bg-[#C1FD35] rounded-[10px] font-bold cursor-pointer max-sm:hidden' onClick={increaseStep}>Continuar</button>
        </div>
    </div>
    <div className='w-[90%] flex justify-end sm:hidden'>

            <button className='w-[233px] h-[64px] bg-[#C1FD35] rounded-[10px] font-bold cursor-pointer text-black' onClick={increaseStep}>Continuar</button>
    </div>

    </>}


    {step === 1 && <>
    <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-12'>
        <p className='text-[24px] text-[#C1FD35] font-bold'>¿Cuánto querés ingresar a la cuenta?</p>
        <div className='w-full flex-col'>
            <div>
        <input type="text" name="" onChange={handleChange} id="" placeholder='$0' className='h-[64px]  max-sm:full bg-white rounded-[10px]'/>

            </div>
            <div className='justify-self-end'>
        <button className={`w-[250px] ${value ? 'bg-[#C1FD35]' : 'bg-[#CECECE]'} h-[64px] rounded-[10px] font-bold max-sm:hidden`} onClick={increaseStep}>Continuar</button>

            </div>

        </div>
        </div>
        <div className='w-[90%] flex justify-end sm:hidden'>
                    <button className={`w-[250px] ${value ? 'bg-[#C1FD35]' : 'bg-[#CECECE]'} h-[64px] rounded-[10px] font-bold text-black`} onClick={increaseStep}>Continuar</button>

        </div>
        </> }




         {step === 2 && <>
          <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-12'>
        <p className='text-[24px] text-[#C1FD35] font-bold'>Revisá que está todo bien</p>
        <div className='h-[1px] w-full bg-[#CECECE] sm:hidden'></div>
            <div className='flex flex-col  gap-3'>
                <div className='flex items-center gap-3'>

                <p className='text-white'>Vas a transferir</p>
                <img src="/edit.svg" alt="" />
                </div>
                <div>

            <p className='text-white font-bold'>$300</p>
                </div>
            </div>
            <div>
                <p className='text-white'>Para</p>
                <p className='text-white font-bold text-[20px]'>Cuenta propia</p>
            </div>
            <div className='text-white'>
                <p>Brubank</p>
                <p>CVU: 0000002100075990000000</p>
            </div>
            <div className='flex justify-end max-sm:hidden'>

            <button className='w-[250px] bg-[#C1FD35] h-[64px] rounded-[10px] font-bold cursor-pointer' onClick={increaseStep}>Continuar</button>
            </div>
        </div>
        <div className='w-[90%] flex justify-end sm:hidden'>

            <button className='w-[250px] bg-[#C1FD35] h-[64px] rounded-[10px] font-bold cursor-pointer text-black' onClick={increaseStep}>Continuar</button>
            </div>
        </>
        }



        {step === 3 && <>
        <div className='w-[90%] h-[150px] bg-[#C1FD35] flex flex-col justify-center gap-10'>
            <div className='flex flex-col justify-center items-center gap-3'>
                <img src="/Check-black.svg" alt="" />
                <p className='text-[24px] text-black font-bold max-sm:text-[16px]'>Ya cargamos el dinero en tu cuenta</p>
            </div>
            </div>
            <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-12'>
                <div>
            <p className='text-white max-sm:text-[12px]'>17 de agosto 2022 a 16:34 hs.</p>
            <p className='text-[#C1FD35] font-bold'>$300</p>
                </div>
           
            <div>
                <p className='text-white max-sm:text-[12px]'>Para</p>
                <p className='text-[#C1FD35] font-bold text-[20px]'>Cuenta propia</p>
            </div>
            <div className='text-white'>
                <p>Brubank</p>
                <p className='max-sm:text-[12px]'>CVU: 0000002100075990000000</p>
            </div>
                
            </div>
            <div className='flex gap-5 w-[90%] justify-end max-sm:flex-col-reverse'>
            <Link href={'/inicio'} type="button" className='bg-[#CECECE] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
            <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
        </div>
            </>}
    
        </>
  )
}

export default SelectCard