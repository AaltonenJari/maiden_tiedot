import { useState, useEffect } from 'react'
import CountryName from './CountryName'

const CountryNames = ({ countryNamesToShow }) => {
  const [selectedCountry, setSelectedCountry] = useState(null)
  
  useEffect(() => {
    setSelectedCountry(null)
  }, [countryNamesToShow])

  const showCountryDetails = (id) => {
      const country = countryNamesToShow.find(c => c.name === id)
      setSelectedCountry(country)
  }

  const numberOfCountries = countryNamesToShow.length

  if (numberOfCountries > 10) {
    return (
      <div>
        Too many matches, specify another filter
      </div>
    )
  }

  if (numberOfCountries > 1) {
    return (
      <div>
        {countryNamesToShow.map((country) => 
          <div key={country.name}>
            {country.name} 
            <button onClick={() => showCountryDetails(country.name)}>Show</button>
          </div>
        )}
        {selectedCountry && <CountryName country={selectedCountry} />}
      </div>
    )
  }

  return (
    <div>
      {countryNamesToShow.map((country) => 
        <CountryName key={country.name} country={country} />
      )}
    </div>
  )
}

export default CountryNames