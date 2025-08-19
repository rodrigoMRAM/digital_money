"use client"
import { useDeposit } from '@/hooks/useDeposit';
import { useListCard } from '@/hooks/useListCard';
import Link from 'next/link'
import React, { useState,useEffect } from 'react'

const SelectCard = () => {
        const [checkedCardId, setCheckedCardId] = useState<number | null>(null)


      const [step , setStep]  = useState(0) 
      const [value, setValue] = useState<string>(''); // <- string, no null
      const { data, isLoading, error } = useListCard()
      const depositMutation = useDeposit()
      const [textError, setTextError] = useState<string>('')
const selectedCard = data?.find(card => card.id === checkedCardId)

const handleCardStep = () => {
  if (checkedCardId === null) {
    setTextError('Seleccioná una tarjeta para continuar');
    return;
  }
  increaseStep();
  setTextError('')
};


      const increaseStep =()=>{
        setStep( step+ 1)
      }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setValue(e.target.value);
};


   const handleCheckbox = (cardId: number) => {
  setCheckedCardId(prev => (prev === cardId ? null : cardId))
}
const handleAmountStep = () => {
  const amount = Number(value);
  if (!value || isNaN(amount) || amount <= 0) {
    setTextError('Ingresá un monto válido');
    return;
  }
  increaseStep();
  
};


   const handleDeposit = () => {
    const amount = Number(value)
    if (!amount || isNaN(amount)) {
      alert('Ingresa un monto válido')
      return
    }
    depositMutation.mutate({
      amount,
      dated: new Date().toISOString(),
      origin: 'Tarjeta', // o el valor que corresponda
      // destination se autocompleta con el cvu del account
    })
    increaseStep()
  }

  return (
    <>
    {step === 0 && <>
    <div className='p-10 rounded-[10px] w-[90%] bg-[#201F22] flex text-black gap-10 flex-col px-12'>
        <p className='text-[#C1FD35] font-bold text-[24px]'>Seleccionar tarjeta</p>
        <div className='p-10 rounded-[10px] w-[100%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tus tarjetas</p>
         {(!data || data.length === 0) && <p className="text-gray-500">No tienes tarjetas asociadas</p>}
              {data && data.map(card => (
                <div key={card.id}>
                <div className='flex justify-between items-center' >
                  <div className='flex items-center gap-3'>
                    <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
                    <p>Terminada en {card.number_id.toString().slice(-4)}</p>
                  </div>
                  <div className='flex flex-col items-end'>
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
  type="checkbox"
  checked={checkedCardId === card.id}
  onChange={() => handleCheckbox(card.id)}
  id={`card-${card.id}`}
  className="hidden"
/>
                      <span className="w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center transition" id='checkbox-span'>
                        {checkedCardId === card.id &&  (
                          <span className="w-3 h-3 rounded-full bg-gray-600" />
                        )}
                      </span>
                    </label>
                  </div>
                </div>
                <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
                        </div>
              ))}
  
       
    </div>
    <p className='text-red-600'>{textError}</p>
        <div className='flex w-full justify-between'>
          <div className='flex w-full justify-between'>

        <div className='flex items-center gap-5' >
            <Link href="/dashboard/tarjetas/add">
        <img src='/plusButton.svg' alt=""  width={'34px'}/>

            </Link>
        <p className='text-[#C1FD35] font-bold'>Nueva tarjeta</p>
        </div>
        <button className='w-[233px] h-[64px] bg-[#C1FD35] rounded-[10px] font-bold cursor-pointer max-sm:hidden' onClick={handleCardStep} id='continuar'>Continuar</button>
          </div>
        </div>
        
    </div>
    <div className='w-[90%] flex justify-end sm:hidden'>

            <button className='w-[233px] h-[64px] bg-[#C1FD35] rounded-[10px] font-bold cursor-pointer text-black' onClick={handleCardStep} id='continuar'>Continuar</button>
    </div>

    </>}


    {step === 1 && <>
    <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-12'>
        <p className='text-[24px] text-[#C1FD35] font-bold'>¿Cuánto querés ingresar a la cuenta?</p>
        <div className='w-full flex-col'>
            <div>
        <input type="number" name="enter-money"  value={value} onChange={handleChange} id="" placeholder='$0' inputMode="numeric" className='h-[64px]  max-sm:full bg-white rounded-[10px]'/>

            </div>
            <p className='text-red-600'>{textError}</p>
            <div className='justify-self-end'>
        <button className={`w-[250px] ${value ? 'bg-[#C1FD35]' : 'bg-[#CECECE]'} h-[64px] rounded-[10px] font-bold max-sm:hidden`} onClick={handleAmountStep} id='continuar2'>Continuar</button>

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

            <p className='text-white font-bold'>${value}</p>
                </div>
            </div>
            <div>
                <p className='text-white'>Para</p>
                <p className='text-white font-bold text-[20px]'>Cuenta propia</p>
            </div>
            <div className='text-white'>
                <p>Tarjeta</p>
                <p>{selectedCard ? selectedCard.number_id : 'Selecciona una tarjeta'}</p>
            </div>
            <div className='flex justify-end max-sm:hidden'>

            <button className='w-[250px] bg-[#C1FD35] h-[64px] rounded-[10px] font-bold cursor-pointer' onClick={handleDeposit}>Continuar</button>
            </div>
        </div>
        <div className='w-[90%] flex justify-end sm:hidden'>

            <button className='w-[250px] bg-[#C1FD35] h-[64px] rounded-[10px] font-bold cursor-pointer text-black' onClick={handleDeposit}>Continuar</button>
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
            <p className='text-white max-sm:text-[12px]'> {new Date().toLocaleString('es-AR', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        })}</p>
            <p className='text-[#C1FD35] font-bold'>$ {value}</p>
                </div>
           
            <div>
                <p className='text-white max-sm:text-[12px]'>Para</p>
                <p className='text-[#C1FD35] font-bold text-[20px]'>Cuenta propia</p>
            </div>
            <div className='text-white'>
                <p>Brubank</p>
                <p className='max-sm:text-[12px]'>{selectedCard ? selectedCard.number_id : 'Selecciona una tarjeta'}</p>
            </div>
                
            </div>
            <div className='flex gap-5 w-[90%] justify-end max-sm:flex-col-reverse'>
            <Link href={'/dashboard/inicio'} type="button" className='bg-[#CECECE] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold' >Ir al inicio</Link>
            <Link href={'/'} type="button" className='bg-[#C1FD35] h-[64px] w-[200px] max-sm:w-full rounded-[10px] text-black shadow-md shadow-black/10 items-center justify-center flex font-bold'>Descargar comprobante</Link>
        </div>
            </>}
    
        </>
  )
}

export default SelectCard