import React from 'react';
import { Link } from 'react-router-dom';

function CountryCard({ country }) {
  return (
    <Link to={`/country/${country.cca3}`} className="country-card">
      <img 
        src={country.flags.svg} 
        alt={`Flag of ${country.name.common}`}
        className="country-flag"
      />
      <div className="country-info">
        <h2 className="country-name">{country.name.common}</h2>
        <p className="country-detail">
          <strong>Population:</strong> {country.population.toLocaleString()}
        </p>
        <p className="country-detail">
          <strong>Region:</strong> {country.region}
        </p>
        <p className="country-detail">
          <strong>Capital:</strong> {country.capital?.[0] || 'N/A'}
        </p>
      </div>
    </Link>
  );
}

export default CountryCard;
