import React from 'react'

const Search = () => {
  return (
    <div className='h-[64px] rounded-[10px] bg-white flex text-black gap-2 shadow-md shadow-black/10 w-[90%] max-sm:w-full'>

        <img src='/search.svg' alt="" className='w-[16px] ml-2'/>
        <input className='w-full ' placeholder='Buscar en tu actividad'
    />
        <p></p>
    </div>
  )
}

export default Search