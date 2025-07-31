'use client'
import { useRouter } from 'next/navigation'

export const useGoBack = (fallbackRoute:string) => {
  const router = useRouter()
    console.log(fallbackRoute)
  const goBack = () => {
    if (fallbackRoute && fallbackRoute !== 'empty') {
      router.push(fallbackRoute)
    } else {
      router.back()
    }
  }
  
  return goBack
}