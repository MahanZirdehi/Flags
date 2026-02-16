import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borderCountries, setBorderCountries] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCountry();
  }, [code]);

  const fetchCountry = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}?fields=name,population,region,capital,flags,cca3,borders,subregion,tld,currencies,languages`);
      
      if (!response.ok) {
        throw new Error('Country not found');
      }
      
      const data = await response.json();
      
      // Handle both single object and array responses
      const countryData = Array.isArray(data) ? data[0] : data;
      setCountry(countryData);
      
      // Fetch border countries
      if (countryData && countryData.borders && countryData.borders.length > 0) {
        const borderPromises = countryData.borders.map(border =>
          fetch(`https://restcountries.com/v3.1/alpha/${border}?fields=name,cca3`)
            .then(res => res.json())
            .then(data => Array.isArray(data) ? data[0] : data)
            .catch(err => null)
        );
        const borderData = await Promise.all(borderPromises);
        setBorderCountries(borderData.filter(d => d !== null));
      } else {
        setBorderCountries([]);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching country:', error);
      setError('Failed to load country details');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="country-page">
        <button className="back-button" onClick={() => navigate('/')}>
          <img 
            src="/assets/arrow-left.svg" 
            alt="Back arrow" 
            className="back-arrow"
          />
          Back
        </button>
        <div className="error-message">
          <p>{error || 'Country not found'}</p>
        </div>
      </div>
    );
  }

  const nativeName = country.name.nativeName 
    ? Object.values(country.name.nativeName)[0]?.common 
    : country.name.common;

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => c.name).join(', ')
    : 'N/A';

  const languages = country.languages
    ? Object.values(country.languages).join(', ')
    : 'N/A';

  return (
    <div className="country-page">
      <button className="back-button" onClick={() => navigate('/')}>
        <img 
          src="/assets/arrow-left.svg" 
          alt="Back arrow" 
          className="back-arrow"
        />
        Back
      </button>

      <div className="country-content">
        <img 
          src={country.flags.svg} 
          alt={`Flag of ${country.name.common}`}
          className="country-flag-large"
        />

        <div className="country-details">
          <h1 className="country-title">{country.name.common}</h1>

          <div className="details-grid">
            <div>
              <p className="detail-item">
                <strong>Native Name:</strong> {nativeName}
              </p>
              <p className="detail-item">
                <strong>Population:</strong> {country.population.toLocaleString()}
              </p>
              <p className="detail-item">
                <strong>Region:</strong> {country.region}
              </p>
              <p className="detail-item">
                <strong>Sub Region:</strong> {country.subregion || 'N/A'}
              </p>
              <p className="detail-item">
                <strong>Capital:</strong> {country.capital?.[0] || 'N/A'}
              </p>
            </div>

            <div>
              <p className="detail-item">
                <strong>Top Level Domain:</strong> {country.tld?.[0] || 'N/A'}
              </p>
              <p className="detail-item">
                <strong>Currencies:</strong> {currencies}
              </p>
              <p className="detail-item">
                <strong>Languages:</strong> {languages}
              </p>
            </div>
          </div>

          {borderCountries.length > 0 && (
            <div className="border-countries">
              <span className="border-title">Border Countries:</span>
              <div className="border-tags">
                {borderCountries.map((border) => (
                  <Link
                    key={border.cca3}
                    to={`/country/${border.cca3}`}
                    className="border-tag"
                  >
                    {border.name.common}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryPage;
