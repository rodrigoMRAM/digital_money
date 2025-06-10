import React from 'react'

interface ButtonProps {
  text: string;
}

const Button = ({text}:ButtonProps) => {
  return (
    <div className='w-[48%] h-[106px] rounded-[10px] bg-[#C1FD35] flex items-center justify-center'>
        <p className='text-black font-bold text-2xl'>{text}</p>
    </div>

  )
}

export default Button