import React, { useState } from 'react'
import logo from "../assets/weather.png"
import search from "../assets/search.png"
import location from "../assets/location.png"

const Navbar = ({ onCitySearch,onLocationfetch}) => {
  const[searchQuery, setSearchQuery]= useState('')

  const handleSearchQuery= (e)=>{
    setSearchQuery(e.target.value)
  }

  const handleSearchSubmit= (e)=>{
    e.preventDefault();
    if(searchQuery){
      onCitySearch(searchQuery)
    }


  }

   const handleLocationClick=()=>{
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition((pos)=>{
        const{latitude, longitude}= pos.coords
        onLocationfetch(latitude, longitude)
      },
      (error)=>{
        console.log(error)

      })

   }
  }
  return (
    <div className='m-4'>
    <div className='flex flex-col items-center justify-between gap-4 lg:flex-row'>
    <img src={logo}  alt="logo" className='w-40 select-none' />

    {/* search bar */}
    <form onSubmit={handleSearchSubmit} className='relative flex items-center w-full max-w-md bg-white rounded-lg shadow-md'>
    <img src={search} alt="search" className=' absolute h-4 w-4 left-3 text-gray-400 select-none' />
    <input type="text" onChange={handleSearchQuery} placeholder='Search for your preferred city...
    ' className='w-full py-2 pl-10 pr-4 text-sm text-gray-700 placeholder-gray-400  border-none rounded-lg outline-none'/>
    <button type='submit' className='bg-black text-white px-5 py-2'>Search</button>



    </form>
    <div onClick={handleLocationClick} className='flex items-center gap-3 px-4 text-sm font-medium text-white bg-green-500 rounded cursor-pointer'>
    <img src={location} alt="location" className='w-8 h-8 select-none' />
    <p>Current location</p>

    </div>

    </div>

    </div>
  )
}

export default Navbar


