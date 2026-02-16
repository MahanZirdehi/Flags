import React, { useState, useRef, useEffect } from 'react';

function Dropdown({ selectedRegion, setSelectedRegion }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const regions = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleRegionSelect = (region) => {
    setSelectedRegion(region === selectedRegion ? '' : region);
    setIsOpen(false);
  };

  return (
    <div className={`dropdown ${isOpen ? 'open' : ''}`} ref={dropdownRef}>
      <button 
        className="dropdown-button" 
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{selectedRegion || 'Filter by Region'}</span>
        <img 
          src="/assets/arrow-down-light.svg" 
          alt="Arrow" 
          className="dropdown-arrow"
        />
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          {regions.map((region) => (
            <div
              key={region}
              className="dropdown-item"
              onClick={() => handleRegionSelect(region)}
            >
              {region}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;
