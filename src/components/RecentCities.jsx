import React from 'react';
import { History, X } from 'lucide-react';

/**
 * RecentCities component to display recently searched cities
 * @param {Object} props - Component props
 * @param {Array} props.cities - List of recent cities
 * @param {Function} props.onCityClick - Function to call when a city is clicked
 * @param {Function} props.onRemoveCity - Function to call when a city is removed from history
 */
const RecentCities = ({ cities, onCityClick, onRemoveCity }) => {
  if (!cities || cities.length === 0) return null;

  return (
    <div className="recent-cities fade-in">
      <h3>
        <History size={18} />
        Recent Searches
      </h3>
      <div className="city-list">
        {cities.map((city, index) => (
          <div key={`${city}-${index}`} className="city-item">
            <button 
              className="city-btn" 
              onClick={() => onCityClick(city)}
              title={`View weather for ${city}`}
            >
              {city}
            </button>
            <button 
              className="remove-btn" 
              onClick={(e) => {
                e.stopPropagation();
                onRemoveCity(city);
              }}
              aria-label={`Remove ${city} from history`}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentCities;
