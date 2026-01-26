import WeatherReport from "./WeatherReport";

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
      <div>
        <WeatherReport city={props.country.capital} country={props.country.name} />
      </div>
    </div>
  )
}

export default CountryName;