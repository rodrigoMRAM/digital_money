"use client"

import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useSelector } from "react-redux";
import type { RootState } from '@/lib/store'
import { useEffect } from "react";
import { useRouter } from 'next/navigation'

export default function Home() {

  const token = useSelector((state: RootState) => state.auth.token)
  const info = useSelector((state: RootState) => state)
  const router = useRouter();
  useEffect(() => {
    if (token) {
      router.push("/dashboard/inicio"); // o la ruta que corresponda a tu app logueada
    }
  }, [token, router]);

  return (
    <div className="flex flex-col h-screen justify-between">  
    <Navbar />
    <div className="relative h-screen">

    <img src="/background.png" alt="" className="w-full h-[100%] max-sm:object-cover" />
    <div className="w-full rounded-t-[30px] bottom-0 absolute h-[148px] bg-[#C1FD35] flex justify-center items-center max-lg:h-[40%]">
      <div className="flex gap-3 absolute bottom-[20px] max-lg:flex-col max-sm:items-center">
        <div className="w-[500px] h-[246px] max-lg:h-[220px] max-sm:h-[190px] max-lg:w-[597px] max-sm:w-[90%] rounded-[30px] gap-[12px] p-[30px] bg-white">
        <p className="text-black font-bold text-[40px] max-sm:text-[28px]">Transferí dinero</p>
        <div className="h-[2px] w-full bg-[#C1FD35] mb-4"></div>
        <p className="text-black text-[20px] max-sm:text-[16px]">Desde Digital Money House vas a poder transferir dinero a otras cuentas, asi como también recibir transferencias y nuclear tu capital en nuestra billetera virtual</p>
        </div>
        <div className="w-[500px] h-[246px] max-lg:h-[220px] max-sm:h-[190px] max-lg:w-[597px] max-sm:w-[90%] rounded-[30px] gap-[12px] p-[30px] bg-white">
        <p className="text-black font-bold text-[40px] max-sm:text-[28px]">Pago de servicios</p>
        <div className="h-[2px] w-full bg-[#C1FD35] mb-4"></div>
        <p className="text-black text-[20px] max-sm:text-[16px]">Pagá mensualmente los servicios en 3 simples clicks. Facil, rápido y conveniente. Olvidate de las facturas en papel</p>
        </div>
      </div>
    </div>
    <div className="w-[418px] max-sm:w-[190px] absolute top-1/4 left-1/6 max-sm:left-1/5 max-sm:pl-3  max-lg:left-1/3 max-lg:top-1/5 transform -translate-x-1/2 -translate-y-1/2  text-white">
      <p className="font-normal text-[48px] leading-[50px] max-sm:leading-[32px] max-sm:text-[27px] ">De ahora en adelante, hacés más con tu dinero</p>
      <p className="font-normal text-[34px] leading-[50px] text-[#C1FD35] max-sm:leading-[32px] max-sm:text-[21px] " >Tu nueva <span className="font-bold">billetera virtual</span></p>
    </div>

    </div>
    <Footer/>
    </div>
  );
}
