"use client"
import React, { useState } from 'react'

const Recent = () => {

    const [step, setStep]  = useState(0)
    const handleSteps  = ()=>{
        setStep(step+1)
    }
  return (
    <>
    {step === 0  &&
    <div className='flex w-[90%] max-sm:w-full rounded-[8px] flex-col bg-white text-black px-5 py-5'>
        <p className='font-bold text-black'>Más recientes</p>
        <div className='w-full h-[1px] bg-black'></div>
        <div className='flex items-center justify-between py-3'>
            <div className='flex items-center gap-5'>

            <img src="/claro.svg" alt="" />
            <p>Claro</p>
            </div>
            <div>
                <p className='font-bold' onClick={handleSteps}>Seleccionar</p>
            </div>
        </div>
        <div className='w-full h-[1px] bg-black'></div>
        <div className='flex items-center justify-between py-3'>
            <div className='flex items-center gap-5'>

            <img src="/cablevision.svg" alt="" />
            <p>Cablevision</p>
            </div>
            <div>
                <p className='font-bold' onClick={handleSteps}>Seleccionar</p>
            </div>
        </div>
        <div className='w-full h-[1px] bg-black'></div>
        <div className='flex items-center justify-between py-3'>
            <div className='flex items-center gap-5'>

            <img src="/personal.svg" alt="" />
            <p>Personal</p>
            </div>
            <div>
                <p className='font-bold' onClick={handleSteps}>Seleccionar</p>
            </div>
        </div>
        <div className='w-full h-[1px] bg-black'></div>
    </div>}

    {step === 1 && <div></div>}
    </>
  )
}

export default Recent