import React from 'react'

interface ButtonProps {
  text: string;
}

const Button = ({text}:ButtonProps) => {
  return (
    <div className='w-[48%] max-sm:w-[100%] h-[106px] rounded-[10px] bg-[#C1FD35] flex items-center justify-center shadow-md shadow-black/10'>
        <p className='text-black font-bold text-2xl'>{text}</p>
    </div>

  )
}

export default Button