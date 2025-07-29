'use client'
import React, { useState } from 'react'
import Step1 from './steps/Step1'
import Step2 from './steps/Step2'
import Step3 from './steps/Step3'

interface Props {
    searchText: string
    pasos: number
    pasosFunction: () => void
}

const Recent = ({ searchText, pasos,pasosFunction }: Props) => {
//   const [step, setStep] = useState(0)


  const servicios = [
    { id: 1, nombre: 'Claro', logo: '/claro.svg' },
    { id: 2, nombre: 'Cablevision', logo: '/cablevision.svg' },
    { id: 3, nombre: 'Personal', logo: '/personal.svg' },
    { id: 4, nombre: 'Claro', logo: '/claro.svg' },
    { id: 5, nombre: 'Personal', logo: '/personal.svg' }
  ]

  // Filtra servicios por coincidencia con el texto (insensible a mayúsculas)
  const serviciosFiltrados = servicios.filter(servicio =>
    servicio.nombre.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <>
      {pasos === 0 && (
        <div className='flex w-[90%] max-sm:w-full rounded-[8px] flex-col bg-white text-black px-5 py-5'>
          <p className='font-bold text-black'>Más recientes</p>
          <div className='w-full h-[1px] bg-black mb-2'></div>

          {serviciosFiltrados.length > 0 ? (
            serviciosFiltrados.map(servicio => (
              <div key={servicio.id}>
                <div className='flex items-center justify-between py-3'>
                  <div className='flex items-center gap-5'>
                    <img src={servicio.logo} alt={servicio.nombre} />
                    <p>{servicio.nombre}</p>
                  </div>
                  <div>
                    <p className='font-bold cursor-pointer' onClick={pasosFunction}>
                      Seleccionar
                    </p>
                  </div>
                </div>
                <div className='w-full h-[1px] bg-black'></div>
              </div>
            ))
          ) : (
            <p className='text-sm italic text-gray-500 mt-3'>No se encontraron coincidencias</p>
          )}
        </div>
      )}

      {pasos === 1 && <Step1 increaseStep={pasosFunction} />}
      {pasos === 2 && <Step2 increaseStep={pasosFunction} />}
      {pasos === 3 && <Step3 />}
    </>
  )
}

export default Recent
