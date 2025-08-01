"use client"
import { useDeleteCard } from '@/hooks/useDeleteCard';
import { useListCard } from '@/hooks/useListCard'
import React, { useEffect, useState, useCallback } from 'react'

interface Props {
  cantidadTarjetas: (value: number) => void
}

interface ConfirmModalProps {
  visible: boolean
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
  message?: string
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  visible,
  onConfirm,
  onCancel,
  loading = false,
  message = '¿Estás seguro que querés eliminar?'
}) => {
  if (!visible) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm mx-4">
        <p className="mb-4 font-medium">{message}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-md bg-gray-200 text-black"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-md bg-[#C1FD35] font-bold"
            disabled={loading}
          >
            {loading ? 'Eliminando...' : 'Confirmar'}
          </button>
        </div>
      </div>
    </div>
  )
}

const Activity: React.FC<Props> = ({ cantidadTarjetas }) => {
  const { data, isLoading, error } = useListCard();
  const deleteCard = useDeleteCard()
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [pendingDeleteId, setPendingDeleteId] = useState<number | null>(null)

  const handleDeleteConfirmed = useCallback(() => {
    if (pendingDeleteId === null) return
    setDeletingId(pendingDeleteId)
    deleteCard.mutate(pendingDeleteId, {
      onSettled: () => {
        setDeletingId(null)
        setPendingDeleteId(null)
      }
    })
  }, [pendingDeleteId, deleteCard])

  useEffect(() => {
    cantidadTarjetas(data ? data.length : 0)
  }, [data, cantidadTarjetas])

  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-white flex text-black gap-2 flex-col px-7 relative'>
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
                  onClick={() => setPendingDeleteId(card.id)}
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

      <ConfirmModal
        visible={pendingDeleteId !== null}
        loading={deletingId === pendingDeleteId}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={handleDeleteConfirmed}
        message="¿Estás seguro que querés eliminar esta tarjeta?"
      />
    </div>
  )
}

export default Activity
