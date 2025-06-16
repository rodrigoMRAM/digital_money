"use client"
import Link from 'next/link'
import React, { useState } from 'react'
import Step1 from './steps/Step1'
import Error from './steps/Error'
import Step2 from './steps/Step2'
import Step3 from './steps/Step3'

const PayService = () => {
 const [checked, setChecked] = useState(false);
      const [step , setStep]  = useState(0) 
      const [value, setValue] = useState(null)
    console.log(step)
    
      const increaseStep =()=>{
        setStep(prev => prev+1)
      }
    const handleChange = (e:any)=>{
        setValue(e.target.value)
    }

  return (
<>
{step === 0 && <Step1 increaseStep={increaseStep} /> }
{step === 1 && <Step2 increaseStep={increaseStep} /> }
{step === 2 && <Step3  /> }
</>
  )
}

export default PayService