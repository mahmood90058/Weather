import React, { useState } from 'react'

import CityandTime from './Components/CityandTime'
import {ToastContainer} from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import Navbar from './Components/Navbar'

function App() {

  const[cityName, setcityName]= useState('')
  const[lat, setLat]= useState(null)
  const[lon, setLon]= useState(null)

  const handleCitySearch= (city)=>{
    setcityName(city)
    setLat(null)
    setLon(null)

  }

  const handleLocationFetch= (latitude, longitude)=>{
    setLat(latitude)
    setLon(longitude)
    setcityName('')
  }

  return (
    <div className=' container mx-auto'>
    <ToastContainer/>
    <div className='w-full h-full'>

     <Navbar onCitySearch={handleCitySearch} onLocationfetch={handleLocationFetch}/>

    </div>

    <div>

     <CityandTime cityName={cityName} lat= {lat} lon= {lon} setLat= {setLat} setLon= {setLon}/>
    </div>


    
    </div>
  )
}

export default App