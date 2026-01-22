const CountryName = (props) => {
  return (
    <div>
      <h1>{props.country.name}</h1>
      <div>Capital: {props.country.capital}</div>
      <div>Area: {props.country.area}</div>
      
      <h2>Languages:</h2>
      <ul>
        {props.country.languages.map((language) => 
          <li key={language}>{language}</li>
        )}
      </ul>
      <img src={props.country.flag} alt={`Flag of ${props.country.name}`} />
    </div>
  )
}

export default CountryName;