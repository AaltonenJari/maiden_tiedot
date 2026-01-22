import './App.css';
import { useState, useEffect } from 'react'
import axios from 'axios'
import Filter from './Components/Filter';
import  CountryNames from './Components/CountryNames';
 
function App() {
  const [countries, setCountries] = useState([])
  const [nameFilter, setNameFilter] = useState('')

  useEffect(() => {
  axios
    .get('https://studies.cs.helsinki.fi/restcountries/api/all')
    .then(response => {
      const countries = response.data
      const countryInfo = countries.map(country => {
        return {
          name: country.name.common,
          capital: country.capital ? country.capital[0] : 'No capital',
          area: country.area,
          languages: country.languages ? Object.values(country.languages) : ['No official language'],
          flag: country.flags.png
        }
      })

      setCountries(countryInfo)
    })
  }, [])

  const handleFilterChange = (event) => {
    setNameFilter(event.target.value)
  }

  const CountryNamesToShow = nameFilter === ''
    ? countries
    : countries.filter(country => {return country.name.toLowerCase().includes(nameFilter.toLowerCase())}) 

  return (
    <div>
      <Filter nameFilter={nameFilter} handleFilterChange={handleFilterChange} />
      <CountryNames countryNamesToShow={CountryNamesToShow} />
    </div>
  );
}

export default App;
