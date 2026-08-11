import React, { useState } from 'react';
import axios from 'axios';
import './Weather.css';

const API_KEY = '5fd838a88678c45b4a826ad9b07bccac';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function Weather() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    setWeatherData(null);

    try {
      const response = await axios.get(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      setWeatherData(response.data);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setError('City not found. Please check the spelling and try again.');
      } else if (err.response && err.response.status === 401) {
        setError('Invalid API key. Please check your API key.');
      } else {
        setError('Failed to fetch weather data. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchWeather();
    }
  };

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="weather-container">
      <header className="weather-header">
        <h1>Weather Report</h1>
        <p className="subtitle">Get real-time weather information for any city</p>
      </header>

      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          aria-label="City name"
        />
        <button
          className="search-button"
          onClick={fetchWeather}
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {error && (
        <div className="error-message" role="alert">
          <span className="error-icon">⚠️</span>
          {error}
        </div>
      )}

      {weatherData && (
        <div className="weather-display">
          <div className="weather-main">
            <div className="city-name">
              <h2>{weatherData.name}, {weatherData.sys.country}</h2>
              <img
                src={getWeatherIcon(weatherData.weather[0].icon)}
                alt={weatherData.weather[0].description}
                className="weather-icon"
              />
            </div>

            <div className="temperature">
              <span className="temp-value">{Math.round(weatherData.main.temp)}</span>
              <span className="temp-unit">°C</span>
            </div>

            <p className="weather-description">
              {weatherData.weather[0].description}
            </p>
          </div>

          <div className="weather-details">
            <div className="detail-card">
              <span className="detail-label">Feels Like</span>
              <span className="detail-value">{Math.round(weatherData.main.feels_like)}°C</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{weatherData.main.humidity}%</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">{weatherData.wind.speed} m/s</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{weatherData.main.pressure} hPa</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Min Temp</span>
              <span className="detail-value">{Math.round(weatherData.main.temp_min)}°C</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Max Temp</span>
              <span className="detail-value">{Math.round(weatherData.main.temp_max)}°C</span>
            </div>
          </div>
        </div>
      )}

      {!weatherData && !error && !loading && (
        <div className="placeholder">
          <p>Enter a city name to get weather information</p>
        </div>
      )}
    </div>
  );
}

export default Weather;
