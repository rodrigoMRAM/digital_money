"use client"
import React, { useState } from 'react'

interface props  {
    toggleOpen : () => void;
    open : boolean;
}

const Activity = ({toggleOpen}:props) => {

 const [open, setOpen] = useState(false)
    const handleClose = ()=>{
        setOpen(!open)
  }

   const handleToggle = ()=>{
        toggleOpen()
    }
    

  return (
    <>
     <div className='p-10 rounded-[10px] w-[100%] bg-white flex text-black gap-2 flex-col px-7'>
      <div className='flex w-full justify-between pb-5'>

        <p className='font-bold'>Tu actividad</p>
        <div className="hidden max-sm:relative max-sm:inline-block">
      {/* Botón de Filtrar */}
      <div className="rounded-[10px] flex justify-around items-center cursor-pointer gap-3" onClick={handleClose}>
        <p className="text-black font-bold">Filtrar</p>
        <img src="/filter.svg" alt="Icono filtro" />
      </div>

      {/* Dropdown */}
      {open && <div className="absolute right-0 top-full mt-2 w-[300px] bg-[#EEEAEA] shadow-lg rounded z-50 h-auto py-3">
        <div className="flex justify-between  px-4 py-2">
          <div className='flex gap-1'>

          <p className='text-black font-bold '>Período</p>
            <img src="/blackKey.svg" alt="icono" />
          </div>
          <div className="flex items-center gap-2">
            <span className='text-black opacity-50'>Borrar filtros</span>
          </div>
        </div>
        <div className='h-[1px] w-full bg-black max-sm:bg-[#EEEAEA]'></div>
        <div className="flex flex-col gap-2 px-4">
          {[
            'Hoy',
            'Ayer',
            'Última semana',
            'Últimos 15 días',
            'Último mes',
            'Último año'
          ].map((label) => (
            <div key={label} className="flex justify-between items-center text-black opacity-50 py-1">
              <p>{label}</p>
              <input type="checkbox" />
            </div>
          ))}
          <div className="flex justify-between items-center">
            <p className='text-black opacity-50'>Otro período</p>
            <img src="/dropdown.svg" alt="" />
          </div>
        </div>
        <div className='flex justify-center pt-3'>

        <button className='w-[90%] flex h-[37px] bg-[#C1FD35] text-black font-bold items-center justify-center rounded-[10px] '>Aplicar</button>
        </div>
      </div>}
      


    </div>
      </div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p onClick={handleToggle}>Transferiste a Rodrigo</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Transfereriste a Consorcio</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-between items-center'>
          <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
          <p>Ingresaste dinero</p>
          </div>
          <div className='flex flex-col items-end'>
            <p>-$ 1265,57</p>
            <p className='opacity-40'>sabado</p>
          </div>
        </div>
        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
        <div className='flex justify-center'>
            <p>1 2 3 4 5 6 7 8</p>
        </div>
       
    </div>
    </>
    
  )
}

export default Activity