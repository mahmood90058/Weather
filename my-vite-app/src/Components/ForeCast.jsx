import React from 'react'
import fore1 from "../assets/fore1.png"
import fore2 from "../assets/fore2.png"
import fore3 from "../assets/fore3.png"
import hourfore1 from "../assets/hourfore1.png"
import hourfore2 from "../assets/hourfore2.png"

const ForeCast = ({ forecast = [] }) => {

  // Dummy daily forecast (only used if no API data)
  const dailyDummy = [
    { tempreture: "20°c", day: "friday", date: "1 sep", icon: fore1 },
    { tempreture: "30°c", day: "saturday", date: "3 sep", icon: fore2 },
    { tempreture: "40°c", day: "sunday", date: "4 sep", icon: fore3 },
    { tempreture: "50°c", day: "thursday", date: "1 sep", icon: fore2 }
  ]

  // Dummy hourly forecast (only used if no API data)
  const hourlyDummy = [
    { time: "12:00", degree: "20°c", windSpeed: "1km/hr", icon: hourfore1 },
    { time: "1:00", degree: "26°c", windSpeed: "3km/hr", icon: hourfore2 },
    { time: "5:00", degree: "28°c", windSpeed: "9km/hr", icon: hourfore1 },
    { time: "9:00", degree: "22°c", windSpeed: "8km/hr", icon: hourfore2 }
  ]

  // Build daily forecast from API
  const dailyforCast = forecast.length > 0
    ? forecast.reduce((acc, item) => {
        const date = new Date(item.dt * 1000).toLocaleDateString()
        if (!acc.find(f => f.date === date)) {
          acc.push({
            tempreture: `${item.main.temp} °C`,
            day: new Date(item.dt * 1000).toLocaleDateString("en-EN", { weekday: "short" }),
            date: date,
            icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
          })
        }
        return acc
      }, []).slice(0, 5)
    : dailyDummy

  // Build hourly forecast from API
  const hourlyforecast = forecast.length > 0
    ? forecast.slice(0, 5).map(item => ({
        time: new Date(item.dt * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
        degree: `${item.main.temp}°C`,
        windSpeed: `${item.wind.speed} km/hr`
      }))
    : hourlyDummy

  return (
    <div className='flex'>
      {/* Daily Forecast */}
      <div className='xl:w-96 w-full h-96 px-4 py-4 m-4 mt-10 bg-black shadow-black shadow-2xl rounded-lg text-white'>
        <h2 className="font-bold text-xl mb-4">5 Days Forecast</h2>
        {
          dailyforCast.map((caste, index) => (
            <div className='flex flex-row justify-between p-4 items-center rounded-lg' key={index}>
              <img src={caste.icon} alt="icon" className='w-10 h-10' />
              <p className='font-bold'>{caste.tempreture}</p>
              <p className='font-bold'>{caste.day}, {caste.date}</p>
            </div>
          ))
        }
      </div>

      {/* Hourly Forecast */}
      <div className='flex-grow h-auto px-4 py-4 bg-black m-4 mt-10 shadow-2xl shadow-black rounded-lg hidden lg:block text-white'>
        <h1 className='flex text-center justify-center font-bold text-2xl'>Hourly Forecast</h1>
        <div className='h-54 flex justify-around items-center gap-4 mt-14'>
          {
            hourlyforecast.map((hourlycast, index) => (
              <div key={index} className='flex flex-col items-center bg-gray-800 gap-5 p-4 w-20 text-center shadow-md '>
                <p className='text-sm font-medium'>{hourlycast.time}</p>
                <img src={hourlycast.icon} alt="hourly icon" className="w-10 h-10" />
                <p>{hourlycast.windSpeed}</p>
                <p>{hourlycast.degree}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default ForeCast
