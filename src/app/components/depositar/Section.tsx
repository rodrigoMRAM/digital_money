"use client"
import Link from 'next/link'
import React from 'react'

const Section = () => {
    const cards = [{
        icon : "/icon-user.svg",
        text: "Transferencia bancaria",
        link: '/dashboard/depositar/cvu',
        id: 'transferencia-bancaria-link'

    },
    {
        icon : "/card.svg",
        text: "Seleccionar tarjeta",
        link: '/dashboard/depositar/card',
        id: 'select-card-link'
    }
 ]

  return (
    <>
    {cards.map((e) => (

    <div className='w-[90%] h-52 bg-[#201F22] rounded-[10px] flex items-center max-sm:h-[122px]' key={e.text}>
            <Link href={e.link} className='w-full ' id={e.id}>    
        <div className='flex justify-between w-full px-5 cursor-pointer'>
            <div className='flex items-center gap-5'>

            <img src={e.icon} alt="" />
            <p className='font-bold text-[#C1FD35]'>{e.text}</p>
            </div>
            <div>
                <img src="/arrowGreen.svg" alt="" />
            </div>

        </div>
            </Link>
    </div>
    ))}
    </>
  )
}

export default Section