import React, { useState } from 'react'

const Filter = () => {
  const [open, setOpen] = useState(false)
    const handleClose = ()=>{
        setOpen(!open)
  }
  return (
    <div className="relative inline-block max-sm:hidden">
      {/* Botón de Filtrar */}
      <div className="h-[64px] w-[172px] bg-[#C1FD35] rounded-[10px] flex justify-around items-center shadow-md shadow-black/10 cursor-pointer" onClick={handleClose}>
        <p className="text-black font-bold">Filtrar</p>
        <img src="/filter.svg" alt="Icono filtro" />
      </div>

      {/* Dropdown */}
      {open && <div className="absolute right-0 top-[58px] mt-2 w-[300px] bg-[#EEEAEA] shadow-lg rounded z-50 h-auto py-3">
        <div className="flex justify-between  px-4 py-2">
          <div className='flex gap-1'>

          <p className='text-black font-bold '>Período</p>
            <img src="/blackKey.svg" alt="icono" />
          </div>
          <div className="flex items-center gap-2">
            <span className='text-black opacity-50'>Borrar filtros</span>
          </div>
        </div>
        <div className='h-[1px] w-full bg-black'></div>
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
  )
}

export default Filter