// app/login/layout.tsx
"use client"
import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-screen justify-between bg-[#eeeae9]">
      <div>

      <Navbar />
      </div>
      <div className='w-full flex-1'>

        {children}
      </div>
      
      <Footer />
    </div>
  )
}
