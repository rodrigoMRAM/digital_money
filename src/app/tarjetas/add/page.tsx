"use client"
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import { useState } from 'react';
import Sidebar from '@/app/components/inicio/Sidebar';



const CardCredit = () => {

    const [cardData, setCardData] = useState({
        number: '',
        name: "",
        expiry: "",
        cvc: "",
        focus: ""
    })


    const { number, name, expiry, cvc } = cardData

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCardData({
            ...cardData,
            [e.target.name]: e.target.value
        })
    }
    const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        setCardData({
            ...cardData,
            focus: e.target.name
        })
    }

    // const handleSubmit = (e:React.FormEvent<HTMLFormElement>)=>{
    //     e.preventDefault()
    //     //validar que los campos no esten vacios
    //     if([number,name,expiry,cvc].includes("")){
    //         //mostrar un mensaje de error
    //         toast.error("All fields are required")
    //         return 

    //     }
    //     //limpiar el estado
    //     setCardData({
    //         number:"",
    //         name:"",
    //         expiry:"",
    //         cvc:"",
    //         focus: ""

    //     })
    //     dispatch({type: "CLEAR_CART", payload: {} as CarProduct})
    // }

    return (
        <div className='h-[100%] flex max-sm:h-[900px]'>
            <div className='hidden sm:flex '>
                <Sidebar />
            </div>
            <div className='w-[90%] my-5 max-sm:w-[90%] flex flex-col items-center pt-10 pb-10 gap-4 mx-10 bg-white rounded-[10px]'>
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
                    <form className='text-black w-full flex flex-col items-center gap-5 mt-5 max-sm:px-5'>
                        <div className='flex gap-10 w-[70%] max-sm:w-[100%] max-sm:flex-col h-[100%]'>
                            <div className='w-1/2 max-sm:w-[100%]'>
                                <input type="text" name='number' placeholder='Número de la tarjeta*' id='number' value={number} onChange={handleInputChange} onFocus={handleInputFocus} className=' h-[64px] shadow-xl rounded-[10px] w-full' />
                            </div>
                            <div className='w-1/2 max-sm:w-[100%]'>
                                <input type="text" name='name' id='name' placeholder='Nombre y apellido*' value={name} onChange={handleInputChange} onFocus={handleInputFocus} className='shadow-xl  h-[64px] rounded-[10px] w-full' />
                            </div>
                        </div>
                        {/* Grupo */}
                        <div className='flex gap-10  w-[70%] max-sm:w-[100%] max-sm:flex-col'>
                            <div className='w-1/2 max-sm:w-[100%]'>
                                <input type="text" name='expiry' placeholder='Fecha de vencimiento*' id='expiry' value={expiry} onChange={handleInputChange} onFocus={handleInputFocus} className='shadow-xl  h-[64px] rounded-[10px] w-full' /> </div>
                            <div className='w-1/2 flex flex-col gap-5 max-sm:w-[100%]'>
                                <input type="text" name='cvc' id='' placeholder='Código de seguridad*' value={cvc} onChange={handleInputChange} onFocus={handleInputFocus} className='shadow-xl rounded-[10px] h-[64px] w-full' />
                                <button type="submit" className='h-[64px] w-full bg-[#CECECE] rounded-[10px] font-bold'>Continuar</button>

                            </div>
                        </div>
                    </form>
                </div>
                            </div>
           
        </div>
    )
}
export default CardCredit