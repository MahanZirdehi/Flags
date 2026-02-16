import React, { useState, useEffect } from 'react';
import Search from '../components/Search';
import Dropdown from '../components/Dropdown';
import CountryCard from '../components/CountryCard';

function HomePage() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags,cca3');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Ensure data is an array
      if (Array.isArray(data)) {
        setCountries(data);
      } else {
        throw new Error('Invalid data format received from API');
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Error fetching countries:', error);
      setError('Failed to load countries. Please try again later.');
      setCountries([]);
      setLoading(false);
    }
  };

  const filteredCountries = Array.isArray(countries) ? countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion
      ? country.region === selectedRegion
      : true;
    return matchesSearch && matchesRegion;
  }) : [];

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <button onClick={fetchCountries} style={{marginTop: '20px', padding: '10px 20px', cursor: 'pointer'}}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="controls">
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Dropdown 
          selectedRegion={selectedRegion} 
          setSelectedRegion={setSelectedRegion} 
        />
      </div>
      <div className="country-grid">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))
        ) : (
          <p style={{gridColumn: '1 / -1', textAlign: 'center', padding: '50px'}}>
            No countries found
          </p>
        )}
      </div>
    </>
  );
}

export default HomePage;
