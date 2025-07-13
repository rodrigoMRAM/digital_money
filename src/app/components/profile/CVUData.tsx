"use client"
import React, { useState } from 'react'
import { copyToClipboard } from './copyToClipboard';
import { useAccount } from '@/hooks/userDataBank';

const CVUData = () => {
  const { data: account } = useAccount();
  console.log(account?.alias)

  const [copied, setCopied] = useState(false);

const handleCopy = async (text:string) => {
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
        <p className='text-[#EEEAEA]'>{account?.cvu}</p>
    </div>
    <div>
        <img src='/copy.svg' alt="" className='cursor-pointer' onClick={()=> handleCopy(`${account?.cvu}`)}/>
    </div>
        </div>
        <div className='h-[1px] w-full bg-white sm:hidden'></div>
        <div className='flex w-full justify-between'>
<div>
    
        <p className='text-[#C1FD35] font-bold'>Alias</p>
        <p className='text-[#EEEAEA]'>{account?.alias}</p>
</div>
        <div>
        <img src='/copy.svg' alt="" className='cursor-pointer' onClick={()=> handleCopy(`${account?.alias}`)} />

        </div>
        </div>
    </div>
  )
}

export default CVUData