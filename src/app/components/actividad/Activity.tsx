"use client"
import { useTransactionList } from '@/hooks/useTransactionList';
import React, { useState } from 'react'
import type { Transaction } from '@/hooks/useTransactionList'

interface props  {
  toggleOpen : () => void;
  open : boolean;
  setOpen: (open: boolean) => void; // <-- agrega esta línea
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  onTransactionClick: (transactionId: number) => void;
  searchText: string;
  setSearchText: (text: string) => void;
}

const filtros = [
  'Hoy',
  'Ayer',
  'Última semana',
  'Últimos 15 días',
  'Último mes',
  'Último año'
]

function filterByDate(transactions: Transaction[], filter: string){
  const now = new Date()
  return transactions.filter(tx => {
    const txDate = new Date(tx.dated)
    switch (filter) {
      case 'Hoy':
        return txDate.toDateString() === now.toDateString()
      case 'Ayer': {
        const ayer = new Date(now)
        ayer.setDate(now.getDate() - 1)
        return txDate.toDateString() === ayer.toDateString()
      }
      case 'lastWeek': {
        const semana = new Date(now)
        semana.setDate(now.getDate() - 7)
        return txDate >= semana && txDate <= now
      }
      case 'lastFifteenDays': {
        const quince = new Date(now)
        quince.setDate(now.getDate() - 15)
        return txDate >= quince && txDate <= now
      }
      case 'lastMonth': {
        const mes = new Date(now)
        mes.setMonth(now.getMonth() - 1)
        return txDate >= mes && txDate <= now
      }
      case 'lastYear': {
        const year = new Date(now)
        year.setFullYear(now.getFullYear() - 1)
        return txDate >= year && txDate <= now
      }
      default:
        return true
    }
  })
}

const Activity = ({
  toggleOpen,
  open,
  setOpen, 
  selectedFilter,
  setSelectedFilter,
  currentPage,
  setCurrentPage,
  onTransactionClick,
  searchText
}: props)=> {



  const { data, isLoading, error } = useTransactionList();
  const handleClose = ()=> setOpen(!open)
  const handleToggle = ()=> toggleOpen()
  
  const handleApply = () => {
  
    setOpen(false)
    setCurrentPage(1) 
  }


const filteredData = data
  ? filterByDate(data, selectedFilter).filter(tx => {
      const field = 
        typeof tx.description === 'string'
          ? tx.description
          : (typeof tx.type === 'string' ? tx.type : '');
      return field.toLowerCase().includes(searchText.toLowerCase());
    })
  : [];

  const itemsPerPage = 10
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
    const pageWindowSize = 3;

const getVisiblePages = (current: number, total: number) => {
  if (total <= pageWindowSize) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  // intentamos centrar current en la ventana, pero sin salirse de [1, total]
  let start = Math.max(1, Math.min(current - 1, total - pageWindowSize + 1));
  return Array.from({ length: pageWindowSize }, (_, i) => start + i);
};
  return (
    <>
      <div className='p-10 rounded-[10px] w-full bg-white flex text-black gap-2 flex-col px-7 h-[100%]'>
        <div className='flex w-full justify-between pb-5'>
          <p className='font-bold'>Tu actividad</p>
          <div className="hidden max-sm:relative max-sm:inline-block">
            {/* Botón de Filtrar */}
            <div className="rounded-[10px] flex justify-around items-center cursor-pointer gap-3" onClick={handleClose}>
              <p className="text-black font-bold">Filtrar</p>
              <img src="/filter.svg" alt="Icono filtro" />
            </div>
            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 top-full mt-2 w-[300px] bg-[#EEEAEA] shadow-lg rounded z-50 h-auto py-3">
                <div className="flex justify-between px-4 py-2">
                  <div className='flex gap-1'>
                    <p className='text-black font-bold'>Período</p>
                    <img src="/blackKey.svg" alt="icono" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className='text-black opacity-50 cursor-pointer'
                      onClick={() => setSelectedFilter('Últimos 15 días')}
                    >
                      Borrar filtros
                    </span>
                  </div>
                </div>
                <div className='h-[1px] w-full bg-black max-sm:bg-[#EEEAEA]'></div>
                <div className="flex flex-col gap-2 px-4">

                  {filtros.map((label) => (
                    <div key={label} className="flex justify-between items-center text-black opacity-80 py-1">
                      <p>{label}</p>
                      <input
                        type="checkbox"
                        checked={selectedFilter === label}
                        onChange={() => setSelectedFilter(label)}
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
                  <button
                    className='w-[90%] flex h-[37px] bg-[#C1FD35] text-black font-bold items-center justify-center rounded-[10px] cursor-pointer '
                    onClick={handleApply}
                  >
                    Aplicar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        {/* Lista de transacciones filtradas y paginadas */}
        {isLoading && <p className="text-center text-gray-500 py-10">Cargando...</p>}
        {error && <p className="text-center text-red-500 py-10">Error al cargar actividad</p>}
        {paginatedData.length === 0 ? (
          <p className="text-center text-gray-500 py-10">No hay actividad en este período</p>
        ) : (
          paginatedData.map((datos) => {
            const fecha = new Date(datos.dated)
            const diasSemana = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
            const diaSemana = diasSemana[fecha.getDay()]
            return (
              <div className='flex justify-between items-center' key={datos.id}>
                <div className='flex items-center gap-3'>
                  <div className='w-8 h-8 rounded-full bg-[#C1FD35]'></div>
                  <p
                    onClick={() => onTransactionClick(datos.id)} // <-- llama al handler con el id
                    id='transaction-description'
                    className="cursor-pointer"
                  >
                    {datos.description ? datos.description : datos.type}
                   
                  </p>
                </div>
                <div className='flex flex-col items-end'>
                  <p>
                    {datos.amount < 0 ? '-' : '+'}${' '}
                    {Math.abs(datos.amount).toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </p>
                  <p className='opacity-40'>{diaSemana}</p>
                </div>
              </div>
            )
          })
        )}
        {/* Paginado */}
        {totalPages > 1 && (
  <div className="flex justify-center gap-2 mt-4 ">
    <button
      className="px-3 py-1 rounded bg-[#EEEAEA] text-black font-bold"
      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
      disabled={currentPage === 1}
    >
      Anterior
    </button>

    {getVisiblePages(currentPage, totalPages).map(p => (
      <button
        key={p}
        className={`px-3 py-1 rounded ${
          currentPage === p
            ? "bg-[#C1FD35] text-black font-bold"
            : "bg-[#EEEAEA] text-black"
        }`}
        onClick={() => setCurrentPage(p)}
      >
        {p}
      </button>
    ))}

    <button
      className="px-3 py-1 rounded bg-[#EEEAEA] text-black font-bold"
      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
      disabled={currentPage === totalPages}
    >
      Siguiente
    </button>
  </div>
)}

        <div className='w-full h-[1px] bg-[#3A393E] max-sm:bg-[#EEEAEA]'></div>
      </div>
    </>
  )
}

export default Activity