"use client"
import React, { useEffect, useState } from 'react'
import Sidebar from '../../components/inicio/Sidebar'
import AvailableMoney from '../../components/inicio/AvailableMoney'
import Button from '../../components/inicio/Button'
import Activity from '../../components/actividad/Activity'
import Contenido from '../../components/actividad/Contenido'
import Filter from '../../components/actividad/Filter'
import { useSearchParams } from 'next/navigation'
import Search from '../../components/inicio/Search'
import { useGoBack } from '../../utils/useGoBack'

export default function page() {
  const [open , setOpen] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState('Últimos 15 días')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedTransactionId, setSelectedTransactionId] = useState<number | null>(null)
  const [searchText, setSearchText] = useState('')
  const searchParams = useSearchParams()
  const toggleOpen = () => setOpen(!open);
  const goBack = useGoBack('/dashboard/inicio')
  // Cuando se selecciona una transacción, abre Contenido y guarda el id
  const handleTransactionClick = (transactionId: number) => {
    setSelectedTransactionId(transactionId)
    setOpen(true)
  }
  
useEffect(() => {
    const q = searchParams.get('q') || ''
    setSearchText(q)
  }, [searchParams])
  return (
    <div className='w-full h-[100%] flex'>
      <div className='hidden sm:flex'>
        <Sidebar/>
      </div>
      <div className='w-[90%] max-sm:w-full flex flex-col items-center sm:pt-10 pb-10 gap-5'>
        {open && selectedTransactionId !== null ? (
          <Contenido
            toggleOpen={toggleOpen}
            open={open}
            transactionId={selectedTransactionId}
          />
        ) : (
          <div className='w-[90%] max-sm:w-[90%] flex flex-col gap-5'>
            <div className='flex max-sm:w-[90%] pt-6 sm:hidden gap-2'>
        <img src="/arrow.svg" alt="" />
        <p className='text-black text-[20px] underline' onClick={goBack}>Tu actividad</p>
        </div>
            <div className='flex w-full gap-5 justify-center'>
              <Search searchText={searchText} setSearchText={setSearchText} />
              <Filter selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
            </div>
            <div className='flex w-full items-center max-h-[100%]'>
              <Activity
                toggleOpen={toggleOpen}
                open={open}
                setOpen={setOpen}
                selectedFilter={selectedFilter}
                setSearchText={setSearchText}
                setSelectedFilter={setSelectedFilter}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                onTransactionClick={handleTransactionClick}
                searchText={searchText}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

