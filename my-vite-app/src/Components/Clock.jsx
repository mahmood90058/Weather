import React, { useEffect, useState } from 'react'

const Clock = () => {
    const [currentTime, setCurrentTime]= useState(new Date());
    useEffect(()=>{
        const timer= setInterval(() => {
            setCurrentTime(new Date())
            
        }, 1000);
        return ()=> clearInterval(timer);
    })
  return (
    <div className='flex flex-col items-center'>
        <h1 className='text-3xl md:text-5xl font-bold'>{new Date().toLocaleTimeString()}</h1>
        <p className='text-sm font-medium md:text-md'>{new Date().toLocaleDateString()}</p>
    </div>
  )
}

export default Clock