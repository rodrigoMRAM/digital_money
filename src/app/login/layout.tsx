// app/login/layout.tsx

import React from 'react'
import Navbar from '../components/login/Navbar'
import Footer from '../components/Footer'

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col h-screen justify-between">
      <Navbar />
      
        {children}
      
      <Footer />
    </div>
  )
}
