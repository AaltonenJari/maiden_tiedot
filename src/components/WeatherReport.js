import { WEATHER_API_KEY } from '../utils/config';
import weatherService from '../services/weatherService';
import React, { useState, useEffect } from 'react';

const WeatherReport = ({ city, country }) => {
  const [coordinates, setCoordinates] = useState(null)
  const [weatherData, setWeatherData] = useState(null)
  const api_key = WEATHER_API_KEY

  useEffect(() => {
    weatherService
      .getCityCoordinates(city, country, api_key)
      .then(data => {
        const cityCoordinates = data.map(city => {
          return {
            name: city.name,
            lat: city.lat,
            lon: city.lon
          }
        })
        setCoordinates(cityCoordinates)
      })
      .catch(error => {
        console.error('Error fetching coordinates:', error)
        setCoordinates(null)
      })
  }, [city, country, api_key])

  useEffect(() => {
    if (coordinates && coordinates.length > 0) {
      weatherService
        .getCityWeatherData(coordinates[0].lat, coordinates[0].lon, api_key)
        .then(data => {
          const weatherInfo =  {
              temperature: data.main.temp,
              weather_icon: data.weather[0].icon,
              wind_speed: data.wind.speed,
          }
          
          setWeatherData(weatherInfo)
        })
        .catch(error => {
          console.error('Error fetching weather data:', error)
          setWeatherData(null)
        })
    }
  }, [coordinates, api_key])

  const weatherIcon = weatherData?.weather_icon ?? null

  return (
    <div>
      <h2>Weather in {city}</h2>
      <p>{weatherData ? `Temperature: ${weatherData.temperature} Celsius` : 'No weather data available'}  </p>
      <p>{<img src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`} alt="Weather icon" />}</p>
      <p>{weatherData ? `Wind: ${weatherData.wind_speed} m/s` : 'No wind data available'}</p>
    </div>
  )
}

export default WeatherReport