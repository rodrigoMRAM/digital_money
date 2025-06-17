"use client"
import React, { useState } from 'react'
import { copyToClipboard } from './copyToClipboard';

const CVUData = () => {

const handleCopy = async (text:string) => {
  console.log(text)
  const [copied, setCopied] = useState(false);
    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className='p-10 rounded-[10px] w-[90%] bg-[#201F22] flex text-black gap-10 flex-col px-7'>
        <p className='text-white font-bold max-sm:text-[14px max-sm:font-light'>Copia tu cvu o alias para ingresar o transferir dinero desde otra cuenta</p>
        <div className='flex w-full justify-between'>
    <div>

        <p className='text-[#C1FD35] font-bold'>CVU</p>
        <p className='text-[#EEEAEA]'>0000002100075320000000</p>
    </div>
    <div>
        <img src='/copy.svg' alt="" onClick={()=> handleCopy('0000002100075320000000')}/>
    </div>
        </div>
        <div className='h-[1px] w-full bg-white sm:hidden'></div>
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