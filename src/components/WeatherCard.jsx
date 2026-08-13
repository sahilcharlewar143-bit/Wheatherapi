import React from 'react';
import { Wind, Droplets, Thermometer, Cloud } from 'lucide-react';

/**
 * WeatherCard component to display current weather details
 * @param {Object} props - Component props
 * @param {Object} props.weather - Weather data from OpenWeather API
 */
const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const { name, main, weather: weatherDetails, wind, sys } = weather;
  const { temp, humidity, feels_like } = main;
  const { description, icon } = weatherDetails[0];
  const { speed } = wind;
  const { country } = sys;

  // Weather icon URL
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`;

  return (
    <div className="weather-card fade-in">
      <div className="weather-header">
        <div className="location">
          <h2>{name}, {country}</h2>
          <p className="description">{description.charAt(0).toUpperCase() + description.slice(1)}</p>
        </div>
        <img src={iconUrl} alt={description} className="weather-icon-large" />
      </div>

      <div className="weather-main">
        <div className="temp-display">
          <h1>{Math.round(temp)}°C</h1>
          <p className="feels-like">Feels like {Math.round(feels_like)}°C</p>
        </div>
      </div>

      <div className="weather-stats">
        <div className="stat-item">
          <Droplets className="stat-icon humidity" size={24} />
          <div className="stat-info">
            <span className="stat-label">Humidity</span>
            <span className="stat-value">{humidity}%</span>
          </div>
        </div>
        <div className="stat-item">
          <Wind className="stat-icon wind" size={24} />
          <div className="stat-info">
            <span className="stat-label">Wind Speed</span>
            <span className="stat-value">{speed} m/s</span>
          </div>
        </div>
        <div className="stat-item">
          <Cloud className="stat-icon clouds" size={24} />
          <div className="stat-info">
            <span className="stat-label">Condition</span>
            <span className="stat-value">{weatherDetails[0].main}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
