import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { CloudSun } from 'lucide-react';

// Import components
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import RecentCities from './components/RecentCities';
import LoadingSpinner from './components/LoadingSpinner';
import ThemeToggle from './components/ThemeToggle';
import ErrorMessage from './components/ErrorMessage';

// Import CSS
import './App.css';

// OpenWeather API constants
const API_KEY = '9633baae5b61c607d318303946e514e8'; // User-provided API key
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Main App component for the Weather Application
 */
function App() {
  // State management
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentCities, setRecentCities] = useState(() => {
    // Load recent cities from localStorage on initial render
    const savedCities = localStorage.getItem('recentCities');
    return savedCities ? JSON.parse(savedCities) : [];
  });
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Load theme preference from localStorage or system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Save recent cities to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('recentCities', JSON.stringify(recentCities));
  }, [recentCities]);

  // Update document theme when isDarkMode changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  /**
   * Fetch weather data from API
   * @param {Object} params - Search parameters (q for city name, lat/lon for coordinates)
   */
  const fetchWeather = useCallback(async (params) => {
    // Basic API Key check
    if (API_KEY === 'YOUR_OPENWEATHER_API_KEY') {
      setError('Please add your OpenWeather API Key to src/App.jsx');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_BASE_URL, {
        params: {
          ...params,
          appid: API_KEY,
          units: 'metric', // Metric units for Celsius
        },
      });

      setWeatherData(response.data);
      
      // Add city to recent list if searching by city name
      if (params.q) {
        addRecentCity(response.data.name);
      }
    } catch (err) {
      console.error('Weather fetch error:', err);
      if (err.response && err.response.status === 404) {
        setError('City not found. Please check the spelling.');
      } else if (err.response && err.response.status === 401) {
        setError('Invalid API Key. Please check your OpenWeather API key.');
      } else {
        setError('An unexpected error occurred. Please try again later.');
      }
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, [recentCities]);

  /**
   * Search for weather by city name
   */
  const handleSearch = (city) => {
    fetchWeather({ q: city });
  };

  /**
   * Fetch weather for current location using Geolocation API
   */
  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeather({ lat: latitude, lon: longitude });
      },
      (err) => {
        console.error('Geolocation error:', err);
        setError('Unable to retrieve your location. Please search by city name.');
        setLoading(false);
      }
    );
  };

  /**
   * Add a city to the recent searches list
   */
  const addRecentCity = (city) => {
    if (!recentCities.includes(city)) {
      const updatedCities = [city, ...recentCities].slice(0, 5); // Keep last 5 unique cities
      setRecentCities(updatedCities);
    } else {
      // If city exists, move it to the top
      const updatedCities = [city, ...recentCities.filter(c => c !== city)];
      setRecentCities(updatedCities);
    }
  };

  /**
   * Remove a city from the recent searches list
   */
  const handleRemoveCity = (cityToRemove) => {
    setRecentCities(recentCities.filter(city => city !== cityToRemove));
  };

  /**
   * Toggle between dark and light themes
   */
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Determine background gradient based on temperature
  const getBackgroundClass = () => {
    if (!weatherData) return 'bg-default';
    const temp = weatherData.main.temp;
    if (temp > 25) return 'bg-hot';
    if (temp < 10) return 'bg-cold';
    return 'bg-moderate';
  };

  return (
    <div className={`app-container ${getBackgroundClass()}`}>
      <div className="content-wrapper">
        <header className="app-header">
          <div className="logo">
            <CloudSun className="logo-icon" size={32} />
            <h1>WeatherPro</h1>
          </div>
          <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </header>

        <main className="app-main">
          <SearchBar onSearch={handleSearch} onLocationClick={handleCurrentLocation} />
          
          <ErrorMessage message={error} onClose={() => setError(null)} />
          
          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              <WeatherCard weather={weatherData} />
              <RecentCities 
                cities={recentCities} 
                onCityClick={handleSearch} 
                onRemoveCity={handleRemoveCity}
              />
            </>
          )}

          {!weatherData && !loading && !error && (
            <div className="welcome-message fade-in">
              <h3>Welcome to WeatherPro</h3>
              <p>Search for a city or use your location to see current weather details.</p>
            </div>
          )}
        </main>

        <footer className="app-footer">
          <p>Powered by OpenWeather API • Created with React</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
