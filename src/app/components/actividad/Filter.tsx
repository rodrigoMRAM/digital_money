import React, { useState } from 'react'

const filtros = [
  'Hoy',
  'Ayer',
  'Última semana',
  'Últimos 15 días',
  'Último mes',
  'Último año'
]

interface FilterProps {
  selectedFilter: string
  setSelectedFilter: (filter: string) => void
}

const Filter: React.FC<FilterProps> = ({ selectedFilter, setSelectedFilter }) => {
  const [open, setOpen] = useState(false)
  const [pendingFilter, setPendingFilter] = useState(selectedFilter)

  const handleClose = () => setOpen(!open)
  const handleApply = () => {
    setSelectedFilter(pendingFilter)
    setOpen(false)
  }

  return (
    <div className="relative inline-block max-sm:hidden">
      <div className="h-[64px] w-[172px] bg-[#C1FD35] rounded-[10px] flex justify-around items-center shadow-md shadow-black/10 cursor-pointer" onClick={handleClose}>
        <p className="text-black font-bold">Filtrar</p>
        <img src="/filter.svg" alt="Icono filtro" />
      </div>
      {open && (
        <div className="absolute right-0 top-[58px] mt-2 w-[300px] bg-[#EEEAEA] shadow-lg rounded z-50 h-auto py-3">
          <div className="flex justify-between  px-4 py-2">
            <div className='flex gap-1'>
              <p className='text-black font-bold '>Período</p>
              <img src="/blackKey.svg" alt="icono" />
            </div>
            <div className="flex items-center gap-2">
              <span className='text-black opacity-50 cursor-pointer' onClick={() => {setPendingFilter('Últimos 15 días') 
                handleApply()}}>Borrar filtros</span>
            </div>
          </div>
          <div className='h-[1px] w-full bg-black'></div>
          <div className="flex flex-col gap-2 px-4">
            {filtros.map((label) => (
              <div key={label} className="flex justify-between items-center text-black opacity-50 py-1">
                <p>{label}</p>
                <input
                  type="checkbox"
                  checked={pendingFilter === label}
                  onChange={() => setPendingFilter(label)}
                  className="accent-[#C1FD35] w-5 h-5"
                />
              </div>
            ))}
            {/* <div className="flex justify-between items-center">
              <p className='text-black opacity-50'>Otro período</p>
              <img src="/dropdown.svg" alt="" />
            </div> */}
          </div>
          <div className='flex justify-center pt-3'>
            <button className='w-[90%] flex h-[37px] bg-[#C1FD35] text-black font-bold items-center justify-center rounded-[10px]' onClick={handleApply}>Aplicar</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Filter