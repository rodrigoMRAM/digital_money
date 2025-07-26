import React, { useEffect , useState} from 'react'
import Logo from '../../assets/logo.svg'
import Link from 'next/link'

const Navbar = () => {

 const [showLink, setShowLink] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hostname = window.location.pathname
      console.log(hostname, 'hostname')
      setShowLink(hostname.includes('create'))
    }
  }, [])
  return (
    <nav className='flex bg-[#C1FD35] w-full h-[64px] items-center justify-between pt-4 pb-4 px-4'>
        <div className='flex w-full items-center justify-between gap-2'>
          <div>

            <Link
            href='/'>
        <img src='/logo_black.svg' alt="" width={'86px'} height={'33px'}/>
            </Link>
              </div>
              <div className=''>

            {showLink && (
            <Link href={'/login'} className='bg-[#3A393E] h-[40px] p-3 rounded px-5 font-bold'>
              Iniciar sesión
            </Link>
          )}
              </div>
        </div>       
        </nav>
  )
}

export default Navbar