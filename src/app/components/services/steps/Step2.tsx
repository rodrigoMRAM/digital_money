import { useListCard } from '@/hooks/useListCard';
import { useTransferMoney } from '@/hooks/useTransferMoney';
import Link from 'next/link'
import React, { useState } from 'react'

type TransactionResponse = {
  id: number;
  account_id: number;
  type: string;
  amount: number;
  dated: string; 
};

type MyComponentProps = {
  increaseStep: () => void;

  service: {
    id: number;
    name: string;
    date: string;
    invoice_value?: number;
  };
  cardNumber: (number: number) => void;
  guardarTransaccion: (resultado: TransactionResponse) => void;
};

type PaymentData = {
  amount: number;
  destination: string;
  dated: string;
  cardNumber: string;
}
const Step2 = ({ increaseStep, service, cardNumber, guardarTransaccion }: MyComponentProps) => {
  console.log('first step', service)
  const [checked, setChecked] = useState(false);
  const [step, setStep] = useState(0)
  const [value, setValue] = useState(null)
  const { data, isLoading, error } = useListCard()
  const [checkedCardId, setCheckedCardId] = useState<number | null>(null)
  const selectedCard = data?.find(card => card.id === checkedCardId)
  const { mutate, isPending, data: datos } = useTransferMoney();
  const tarjetasConOpcionDinero = [{ id: -1, number_id: 'Dinero en cuenta' }, ...(data || [])];


  const handleChange = (e: any) => {
    setValue(e.target.value)
  }
  const handleCheckbox = (cardId: number, tarjeta: number) => {
    setCheckedCardId(prev => (prev === cardId ? null : cardId))
    const cardNumberConverted = tarjeta.toString().slice(-4); 
    cardNumber(Number(cardNumberConverted))
  }

  const handlePay = () => {
    if (!checkedCardId || !service.invoice_value) {
      alert("Selecciona una tarjeta antes de continuar.");
      return;
    }

    mutate(
      {
        amount: service.invoice_value,
        destination: service.name, 
      },
      {
        onSuccess: (data) => {
          console.log('Transferencia exitosa:', data);
          guardarTransaccion(data); 
          increaseStep(); 
        },
        onError: (err: any) => {
          console.error('Error en transferencia:', err.message);
          alert(`Error: ${err.message}`);
        },
      }
    );
  };


  return (
    <div className='flex flex-col w-[90%]  gap-4 max-sm:w-[100%]'>
      <div className=' bg-black rounded-[8px]  px-10 py-10 items-center flex flex-col justify-center '>
        <div className='w-full flex justify-between items-center pb-5'>
          <p className='font-bold text-[#C1FD35] text-[24px]'>{service.name}</p>
          <p className='max-sm:text-[12px]'>Ver detalles del pago</p>
        </div>
        <div className='w-full bg-[#3A393E] h-[1px]'></div>
        <div className='w-full flex justify-between items-center pt-5'>
          <p className='text-[24px] font-bold text-white'>Total a pagar</p>
          <p className='text-[24px] font-bold text-white'>${service.invoice_value}</p>        </div>
      </div>

      <div className='p-10 rounded-[10px] w-[100%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold'>Tus tarjetas</p>
        {(!data || data.length === 0) && <p className="text-gray-500">No tienes tarjetas asociadas</p>}

        {[{ id: -1, number_id: 'Dinero en cuenta' }, ...(data || [])].map(card => (
          <React.Fragment key={card.id}>
            <div className='flex justify-between items-center'>
              <div className='flex items-center gap-3'>
                <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
                <p>
                  {card.id === -1
                    ? 'Dinero en cuenta'
                    : `Terminada en ${card.number_id.toString().slice(-4)}`}
                </p>
              </div>
              <div className='flex flex-col items-end'>
                <label className="flex items-center gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={checkedCardId === card.id}
                    onChange={() => handleCheckbox(card.id, Number(card.number_id))}

                    className="hidden"
                  />
                  <span className="w-6 h-6 rounded-full border-2 border-gray-600 flex items-center justify-center transition" id='press-check' >
                    {checkedCardId === card.id && (
                      <span className="w-3 h-3 rounded-full bg-gray-600" />
                    )}
                  </span>
                </label>
              </div>
            </div>
            <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
          </React.Fragment>
        ))}



      </div>
      <div className='w-full flex justify-end'>
        <button
          className='rounded-[10px] text-black font-bold h-[64px] w-[233px] bg-[#C1FD35] shadow-md shadow-black/10 flex justify-center items-center'
          onClick={handlePay}
          disabled={isPending}
          id='press-pay'
        >
          {isPending ? 'Procesando...' : 'Pagar'}
        </button>
      </div>
    </div>
  )
}

export default Step2