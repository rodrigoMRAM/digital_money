"use client"
import { useDeleteCard } from '@/hooks/useDeleteCard';
import { useListCard } from '@/hooks/useListCard'
import React, { useEffect, useState } from 'react'


interface props {
  cantidadTarjetas: (value: number) => void
}




const Activity = ({cantidadTarjetas}:props) => {
const { data, isLoading, error } = useListCard();
const deleteCard = useDeleteCard()
 const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleDelete = (id: number) => {
    setDeletingId(id)
    deleteCard.mutate(id, {
      onSettled: () => setDeletingId(null)
    })
  }

  useEffect(() => {
    cantidadTarjetas(data ? data.length : 0)
  }, [data, cantidadTarjetas])
  

  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-white flex text-black gap-2 flex-col px-7'>
        <p className='font-bold max-sm:pb-3'>Tus tarjetas</p>
        <div className='w-full h-[1px] none max-sm:bg-[#EEEAEA] max-sm:block'></div>
         {(!data || data.length === 0) ? (
      <p className="text-center text-gray-500 py-10">No tienes tarjetas asociadas</p>
    ) : (
      data.map(card => (
        <React.Fragment key={card.id}>
          <div className='flex justify-between items-center'>
            <div className='flex items-center gap-3 py-5'>
              <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
              <p>Terminada en {card.number_id.toString().slice(-4)}</p>
            </div>
            <div className='flex flex-col items-end'>
              <button
                className='font-bold text-black cursor-pointer'
                id='delete-button'
                onClick={() => handleDelete(card.id)}
                disabled={deletingId === card.id}
              >
                {deletingId === card.id ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
          <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        </React.Fragment>
      ))
    )} 
    </div>
  )
}

export default Activity