'use client'
import React, { useState } from 'react'
import Step1 from './steps/Step1'
import Step2 from './steps/Step2'
import Step3 from './steps/Step3'
import { useService } from '@/hooks/useServices'

interface Props {
  searchText: string
  pasos: number
  pasosFunction: () => void
}

type TransactionResponse = {
  id: number;
  account_id: number;
  type: string;
  amount: number;
  dated: string; // o Date si querés parsearlo
};


const Recent = ({ searchText, pasos, pasosFunction }: Props) => {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  // Trae todos los servicios si no hay ID seleccionado
  const [newData, setNewData] = useState<any>(null)
  const { data, isLoading, error } = useService(selectedId ? { id: selectedId } : {})
  const [cardNumber, setCardNumber] = useState(0)
  const [transaction, setTransaction] = useState<TransactionResponse | null>(null);
  console.log(cardNumber)
  const guardarTransaccion = (resultado: TransactionResponse) => {
  setTransaction(resultado);
};

  const handleSelect = (id: number) => {
    setSelectedId(id)
    pasosFunction() // avanzar al siguiente paso
  }

  const addCardNumber = (number: number) => {
    setCardNumber(number)
  }
  // Si está cargando y todavía no se seleccionó servicio
  if (isLoading && pasos === 0)
    return <p className="text-sm italic text-gray-500">Cargando servicios...</p>

  if (error)
    return <p className="text-sm italic text-red-500">Error al cargar servicios</p>

  const servicios = Array.isArray(data) ? data : data ? [data] : []

  const serviciosFiltrados = servicios.filter(servicio =>
    servicio?.name?.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <>
      {pasos === 0 && (
        <div className='flex w-[90%] max-sm:w-full rounded-[8px] flex-col bg-white text-black px-5 py-5'>
          <p className='font-bold text-black'>Más recientes</p>
          <div className='w-full h-[1px] bg-black mb-2'></div>

          {serviciosFiltrados.length > 0 ? (
            serviciosFiltrados.map(servicio => (
              servicio && (
                <div key={servicio.id}>
                  <div className='flex items-center justify-between py-3'>
                    <div className='flex items-center gap-5'>
                      {(() => {
  const lowerName = servicio.name?.toLowerCase() || '';
  const logos = [
    'netflix', 'amazon', 'funimation', 'peacock', 'paramount',
    'mubi', 'crunchyroll', 'discovery', 'hulu', 'apple',
    'disney', 'hbo'
  ];

  const matchedLogo = logos.find(service => lowerName.includes(service));
  const logoSrc = matchedLogo ? `/services/${matchedLogo}.svg` : '/service-default.svg';

  return <img src={logoSrc} alt={servicio.name} className="w-8 h-8" />;
})()}

                      <p>{servicio.name}</p>
                    </div>
                    <div>
                      <p className='font-bold cursor-pointer' onClick={() => handleSelect(servicio.id)} id='service-select'>
                        Seleccionar
                      </p>
                    </div>
                  </div>
                  <div className='w-full h-[1px] bg-black'></div>
                </div>
              )
            ))
          ) : (
            <p className='text-sm italic text-gray-500 mt-3'>No se encontraron coincidencias</p>
          )}
        </div>
      )}

     {pasos === 1 && selectedId && data && !Array.isArray(data) && (
  <Step1 increaseStep={pasosFunction} service={data} setNewData={setNewData}  />
)}


      {pasos === 2 && selectedId && data && !Array.isArray(data) && (
  <Step2 increaseStep={pasosFunction}  service={data} cardNumber={addCardNumber} guardarTransaccion={guardarTransaccion} />
)}

   {pasos === 3 && selectedId && data && !Array.isArray(data) && (
  <Step3  service={transaction} cardNumber={cardNumber} datos={data} />
)}

      {/* {pasos === 3 && <Step3  />} */}
    </>
  )
}

export default Recent
