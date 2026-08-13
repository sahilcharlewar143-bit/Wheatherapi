import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

/**
 * SearchBar component for city search and current location detection
 * @param {Object} props - Component props
 * @param {Function} props.onSearch - Function to call when search is submitted
 * @param {Function} props.onLocationClick - Function to call for current location
 */
const SearchBar = ({ onSearch, onLocationClick }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <div className="input-group">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search city"
        />
        <button type="submit" className="search-btn">Search</button>
      </div>
      <button 
        type="button" 
        className="location-btn" 
        onClick={onLocationClick}
        title="Get current location weather"
      >
        <MapPin size={20} />
      </button>
    </form>
  );
};

export default SearchBar;
