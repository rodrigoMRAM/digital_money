// app/login/layout.tsx
"use client"
import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-[100%] justify-between bg-[#eeeae9]">
      <Navbar />
      
        {children}
      
      <Footer />
    </div>
  )
}
