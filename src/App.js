import './App.css';
import { useState, useEffect } from 'react'
import Filter from './components/Filter';
import CountryNames from './components/CountryNames';
import countryService from './services/countryService';
 
function App() {
  const [countries, setCountries] = useState([])
  const [nameFilter, setNameFilter] = useState('')

  useEffect(() => {
  countryService
    .getAll()
    .then(initialCountries => {
        const countryInfo = initialCountries.map(country => {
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
