"use client"
import React from 'react'
interface ModalConfirmProps {
  onClose: () => void;}
const ModalConfirm = ({onClose}:ModalConfirmProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-lg p-6 w-full max-w-sm mx-4">
        <div className='flex flex-col justify-center items-center gap-4 mb-4'>
        
        <img src="/Check.svg" alt="" width={50} />
        <p className="font-medium text-black">Tarjeta creada con exito</p>
    
          <button
           onClick={onClose}
           className="px-4 py-2 rounded-md bg-[#C1FD35] font-bold text-black cursor-pointer"
           >
            Ok
          </button>
              </div>
    
      </div>
    </div>
  )
}

export default ModalConfirm;
