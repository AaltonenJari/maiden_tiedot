import axios from 'axios'
const baseUrlforCoordinates = 'http://api.openweathermap.org/geo/1.0/direct'
const baseUrlForWeatherData = 'https://api.openweathermap.org/data/2.5/weather'

const getCityCoordinates = (cityName, countryCode, api_key) => {
  const requestString = `${baseUrlforCoordinates}?q=${cityName},${countryCode}&appid=${api_key}`  
  const request = axios.get(requestString)
  return request.then(response => response.data)
}

const getCityWeatherData = (lat, lon, api_key) => {
  const requestString = `${baseUrlForWeatherData}?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`
  const request = axios.get(requestString)
  return request.then(response => response.data)
}

const countryService = { getCityCoordinates, getCityWeatherData }

export default countryService