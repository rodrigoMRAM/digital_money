import React from 'react'

const CVUData = () => {
  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-black flex text-black gap-10 flex-col px-7'>
        <p className='text-white font-bold'>Copia tu cvu o alias para ingresar o transferir dinero desde otra cuenta</p>
        <div className='flex w-full justify-between'>
    <div>

        <p className='text-[#C1FD35] font-bold'>CVU</p>
        <p className='text-[#EEEAEA]'>0000002100075320000000</p>
    </div>
    <div>
        <img src='/copy.svg' alt="" />
    </div>
        </div>
        <div className='flex w-full justify-between'>
<div>
    
        <p className='text-[#C1FD35] font-bold'>Alias</p>
        <p className='text-[#EEEAEA]'>estealiasnoexiste</p>
</div>
        <div>
        <img src='/copy.svg' alt="" />

        </div>
        </div>
    </div>
  )
}

export default CVUData