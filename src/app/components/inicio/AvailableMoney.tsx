import React from 'react'

const AvailableMoney = () => {
  return (
    <div className='w-[90%] bg-black h-60 rounded-[8px]'>
        <div className='flex justify-end gap-4 pt-8 pr-10'>

        <a href="" className='underline'>Ver tarjetas</a>
        <a href="" className='underline'>Ver CVU</a>
        </div>
        <div className='flex flex-col  w-fit pl-8 gap-2'>
            <p className='font-bold'>Dinero disponible</p>
            <div className='border-2 flex justify-center items-center h-[74px] px-2' style={{borderColor:'#C1FD35',borderRadius: '100px'}}>
                <p className='font-bold text-4xl'>$ 6.890.534,17</p>
            </div>
        </div>
        </div>
  )
}

export default AvailableMoney