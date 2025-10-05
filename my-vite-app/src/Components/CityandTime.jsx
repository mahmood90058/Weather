import React, { useEffect, useState } from 'react';
import sun from "../assets/sun.png";
import Clock from './Clock';
import sunrise from "../assets/sunrise.png";
import sunset from "../assets/sunset.png";
import sunny from "../assets/sunn.png";
import humidity from "../assets/humidity.png";
import wind from "../assets/wind.png";
import guage from "../assets/gauge.png";
import uv from "../assets/uv.png";
import ForeCast from './ForeCast';
import { toast } from 'react-toastify';
import axios from "axios";

const API_KEY = "f5be73fd61baa6038f1ccac428a05eac";

const CityandTime = ({ cityName, lat, lon, setLat, setLon }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [foreCastData, setForeCastData] = useState(null);
  const [uvIndex, setUvIndex] = useState(null);

  const fetchData = async () => {
    try {
      let url = "";

      if (cityName) {
        const encodedCity = encodeURIComponent(cityName);
        url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&appid=${API_KEY}`;
      } else if (lat && lon) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
      } else {
        toast.error("Missing city name or coordinates");
        return;
      }

      const currentWeather = await axios.get(url);
      setWeatherData(currentWeather.data);

      const { coord } = currentWeather.data;
      setLat(coord.lat);
      setLon(coord.lon);

      const forecast = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&units=metric&appid=${API_KEY}`
      );
      setForeCastData(forecast.data);

      const uv = await axios.get(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${coord.lat}&lon=${coord.lon}&exclude=hourly,minutely,daily,alerts&appid=${API_KEY}`
      );

      // Fix: Ensure current and uvi exist
      setUvIndex(uv.data?.current?.uvi ?? "N/A");
    } catch (error) {
      console.log("Error fetching weather data:", error);
    }
  };

  useEffect(() => {
    if (!cityName && (!lat || !lon)) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLat(latitude);
          setLon(longitude);
        },
        (error) => {
          console.log("Geolocation error:", error);
          toast.error("Location access denied. Please enter a city manually.");
        }
      );
    } else {
      fetchData();
    }
  }, [cityName, lat, lon]);

  useEffect(() => {
    if (lat && lon && !cityName) {
      fetchData();
    }
  }, [lat, lon]);

  if (!weatherData || !foreCastData) {
    return (
      <div className='flex items-center justify-center text-white text-3xl md:text-6xl'>
        Loading...
      </div>
    );
  }

  const { main, weather, sys, wind: windData } = weatherData;
  const { list } = foreCastData;

  const weatherImgurl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <>
      <div className='flex flex-col xl:flex-row gap-4'>
        {/* City and Clock */}
        <div className='w-full xl:w-1/3 h-auto md:h-72 bg-black shadow-2xl shadow-black rounded-lg text-white p-4 flex flex-col justify-between items-center'>
          <h1 className='text-2xl md:text-3xl font-bold'>
            {cityName || weatherData.name}
          </h1>
          <img src={sun} alt="sun" className='w-24 select-none' />
          <Clock />
        </div>

        {/* Weather Info */}
        <div className='flex-grow h-auto md:h-74 bg-black shadow-2xl rounded-lg text-white p-4 flex flex-col justify-around md:flex-row md:items-stretch items-center gap-4'>
          <h1 className='text-5xl md:text-7xl font-bold'>{main.temp}&#8451;</h1>
          <p className='text-center'>
            Feels Like:
            <span className='text-xl md:text-2xl ml-2 font-medium'>
              {main.feels_like}&#8451;
            </span>
          </p>

          <div className='flex xl:flex-col md:flex-row items-center gap-4'>
            <div className='flex items-center gap-2'>
              <img src={sunrise} alt="sunrise" className='h-8 md:h-10 select-none' />
              <div className='text-center'>
                <h6>Sunrise</h6>
                <p>{new Date(sys.sunrise * 1000).toLocaleTimeString()}</p>
              </div>
            </div>

            <div className='flex items-center gap-2'>
              <img src={sunset} alt="sunset" className='h-8 md:h-10 select-none' />
              <div className='text-center'>
                <h6>Sunset</h6>
                <p>{new Date(sys.sunset * 1000).toLocaleTimeString()}</p>
              </div>
            </div>
          </div>

          <div className='flex flex-col justify-center items-center'>
            <img src={weatherImgurl || sunny} alt="weather" className='w-36 h-36 md:w-52 md:h-52 select-none' />
            <p className='font-bold text-xl md:text-3xl'>{weather[0].description}</p>
          </div>
        </div>

        {/* Additional Weather Info */}
        <div className='md:grid md:grid-cols-2 flex flex-row justify-between md:p-4 gap-4 bg-white text-black rounded-lg'>
          <div className='flex flex-col gap-2 items-center'>
            <img src={humidity} alt="humidity" className='h-8 md:h-10 select-none' />
            <p>{main.humidity}%</p>
            <h6>Humidity</h6>
          </div>
          <div className='flex flex-col gap-2 items-center'>
            <img src={wind} alt="wind" className='h-8 md:h-10 select-none' />
            <p>{windData?.speed ?? "N/A"} km/hr</p>
            <h6>Wind Speed</h6>
          </div>
          <div className='flex flex-col gap-2 items-center'>
            <img src={guage} alt="pressure" className='h-8 md:h-10 select-none' />
            <p>{main.pressure} hPa</p>
            <h6>Pressure</h6>
          </div>
          <div className='flex flex-col gap-2 items-center'>
            <img src={uv} alt="uv" className='h-8 md:h-10 select-none' />
            <p>{uvIndex !== null ? uvIndex : "N/A"}</p>
            <h6>UV</h6>
          </div>
        </div>
      </div>

      <ForeCast forecast={list} />
    </>
  );
};

export default CityandTime;
