'use client'
import React, { useState } from 'react'
import Error from './Error' // asegurate de que la ruta coincida

interface Step1Props {
  increaseStep: () => void
  service: {
    id: number
    name: string
    date: string
    invoice_value?: number
  }
  setNewData: (data: any) => void // función para actualizar los datos
}

const Step1 = ({ increaseStep, service ,setNewData}: Step1Props) => {
  console.log(service)
  const [inputValue, setInputValue] = useState('')
  const [showError, setShowError] = useState(false)

  const handleContinue = () => {
    if (inputValue === '12345678910') {
      setShowError(false)
      increaseStep()
    } else {
      setShowError(true)
    }
  }
  const changeError = () => {
    setShowError(false)}

  return (
    <>
    {showError ? <Error changeError={changeError} /> :<div className='flex w-full items-center h-screen flex-col gap-5'>
      <div className='bg-[#201F22] rounded-[8px] w-[90%]  px-10 py-10 max-sm:w-[100%]'>
        <p className='font-bold text-[#C1FD35] pb-5'>Número de cuenta sin el primer 2</p>
        <div className='flex flex-col gap-3'>
          <input
            type='text'
            value={inputValue}
            placeholder='Ej: 12345678910'
            id='account-number-input'
            maxLength={11}
            onChange={(e) => setInputValue(e.target.value)}
            className='bg-white w-[475px] max-sm:w-[100%] h-[64px] rounded-[10px] text-black'
            />
          <p className='text-[12px] max-sm:hidden'>
            Son 11 números sin espacios, sin el “2” inicial. Agregá ceros adelante si tenés menos.
          </p>
          
        </div>

        <div className='flex w-full justify-end max-sm:hidden'>
          <button
          id='continue-button'
            className='w-[200px] h-[64px] rounded-[10px] bg-[#C1FD35] text-black flex justify-center font-bold items-center'
            onClick={handleContinue}
            >
            Continuar
          </button>
        </div>
      </div>

      <div className='flex justify-end w-[90%] sm:hidden max-sm:w-[100%]'>
        <button
          className='w-[200px] h-[64px] rounded-[10px] bg-[#C1FD35] text-black flex justify-center font-bold items-center'
          onClick={handleContinue}
          >
          Continuar
        </button>
      </div>
    </div>}
    
          </>
  )
}

export default Step1
