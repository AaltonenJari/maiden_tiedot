import CountryName from "./CountryName"

const CountryNames = ({ countryNamesToShow }) => {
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
          <div key={country.name}>{country.name}</div>
        )}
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