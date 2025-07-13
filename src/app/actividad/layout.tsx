// app/login/layout.tsx
"use client"
import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen justify-between bg-[#eeeae9]">
      <Navbar />
      
        <main className="flex-grow">
        {children}
      </main> 
      
      <Footer />
    </div>
  )
}
