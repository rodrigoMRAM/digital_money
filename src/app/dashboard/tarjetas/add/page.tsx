"use client"
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import { useState } from 'react';
import Sidebar from '@/app/components/inicio/Sidebar';
import { useAddCard } from '@/hooks/useAddCard';
import { useSearchParams } from 'next/navigation';
import { useSelector } from 'react-redux'
import { RootState } from '@/lib/store'
import ModalConfirm from '@/app/components/cards/ModalConfirm';


const CardCredit = () => {
    const addCard = useAddCard()
    const searchParams = useSearchParams()
    const cantidad = searchParams.get('cantidad')
    const cantidadTarjetas = useSelector((state: RootState) => state.tarjetas.cantidadTarjetas)
    const [close, setClose] = useState(false)
    const onClose = () => {
        setClose(false)
    }
    const [cardData, setCardData] = useState({
        number: '',
        name: "",
        expiry: "",
        cvc: "",
        focus: ""
    })

    const { number, name, expiry, cvc } = cardData

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;

    if (name === "name") {
        value = value.replace(/[^a-zA-Z\s]/g, "");
    }

    if (name === "number") {
        value = value.replace(/\D/g, "");
    }

    if (name === "expiry") {
        value = value.replace(/\D/g, "");
    }

    if (name === "cvc") {
        value = value.replace(/\D/g, "");
    }

    setCardData({
        ...cardData,
        [name]: value
    });
};

    const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        setCardData({
            ...cardData,
            focus: e.target.name
        })
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (cantidadTarjetas >= 10) {
            alert("No se pueden agregar más de 10 tarjetas");
            return;
        }

        if ([number, name, expiry, cvc].some(val => val.trim() === "")) {
            alert("Todos los campos son obligatorios");
            return;
        }

        // Formatear expiry: "MMYY" -> "MM/YYYY"
        let formattedExpiry = expiry;
        if (/^\d{4}$/.test(expiry)) {
            formattedExpiry = expiry.slice(0, 2) + '/20' + expiry.slice(2);
        }

        addCard.mutate({
            cod: Number(cvc),
            expiration_date: formattedExpiry,
            first_last_name: name,
            number_id: Number(number)
        }, {
            onSuccess: () => {
                setClose(true);
            },
        });

        setCardData({
            number: "",
            name: "",
            expiry: "",
            cvc: "",
            focus: ""
        });
    };

    return (
        <div className='h-[100%] flex max-sm:h-[900px] justify-center'>
            <div className='hidden sm:flex '>
                <Sidebar />
            </div>
            <div className='w-[90%] my-5 max-sm:w-[90%] flex flex-col items-center pt-10 pb-10 gap-4 mx-10 max-sm:mx-0 bg-white rounded-[10px]'>

                <div className='flex flex-col w-full'>

                    <div>
                        <Cards
                            number={number}
                            name={name}
                            expiry={expiry}
                            cvc={cvc}
                            focused={cardData.focus as any}
                        />
                    </div>
                    <form className='text-black w-full flex flex-col items-center gap-5 mt-5 max-sm:px-5' onSubmit={handleSubmit}>
                        <div className='flex gap-10 w-[70%] max-sm:w-[100%] max-sm:flex-col h-[100%]'>
                            <div className='w-1/2 max-sm:w-[100%]'>
                                <input type="text" name='number' placeholder='Número de la tarjeta*' id='number' maxLength={16} value={number} onChange={handleInputChange} onFocus={handleInputFocus} className=' h-[64px] shadow-xl rounded-[10px] w-full' />
                            </div>
                            <div className='w-1/2 max-sm:w-[100%]'>
                                <input type="text" name='name' id='name' placeholder='Nombre y apellido*' value={name} onChange={handleInputChange} onFocus={handleInputFocus} className='shadow-xl  h-[64px] rounded-[10px] w-full' />
                            </div>
                        </div>
                        {/* Grupo */}
                        <div className='flex gap-10  w-[70%] max-sm:w-[100%] max-sm:flex-col'>
                            <div className='w-1/2 max-sm:w-[100%]'>
                                <input type="text" name='expiry' placeholder='Fecha de vencimiento*' maxLength={4} id='expiry' value={expiry} onChange={handleInputChange} onFocus={handleInputFocus} className='shadow-xl  h-[64px] rounded-[10px] w-full' />
                            </div>
                            <div className='w-1/2 flex flex-col gap-5 max-sm:w-[100%]'>
                                <input type="text" name='cvc' id='cvc' placeholder='Código de seguridad*' maxLength={3} value={cvc} onChange={handleInputChange} onFocus={handleInputFocus} className='shadow-xl rounded-[10px] h-[64px] w-full' />
                                <button type="submit" className='h-[64px] w-full bg-[#CECECE] rounded-[10px] font-bold'>
                                    {addCard.isPending ? "Agregando..." : "Continuar"}
                                </button>
                                {addCard.isError && <p className="text-red-500">Error: {(addCard.error as any)?.message}</p>}
                            </div>
                        </div>
                    </form>
                </div>
            </div>

            {close && <ModalConfirm onClose={onClose} />}
        </div>
    )
}
export default CardCredit