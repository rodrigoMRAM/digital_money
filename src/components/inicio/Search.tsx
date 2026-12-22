'use client'
import React from 'react'
import { useRouter } from 'next/navigation'
import type { SearchInputProps } from '@/types/components'


const Search: React.FC<SearchInputProps> = ({ searchText, setSearchText }) => {
  const router = useRouter()

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      router.push(`/dashboard/actividad?q=${encodeURIComponent(searchText)}`)
    }
  }

  return (
    <div className='h-[64px] rounded-[10px] bg-white flex text-black gap-2 shadow-md shadow-black/10 w-[90%] max-sm:w-full'>
      <img src='/search.svg' alt='' className='w-[16px] ml-2' />
      <input
        className='w-full outline-none'
        placeholder='Buscar en tu actividad'
        value={searchText}
        onChange={e => setSearchText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
    </div>
  )
}

export default Search
