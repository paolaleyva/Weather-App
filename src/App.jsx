import { useState, useEffect } from 'react';
import axios from 'axios';
import WeatherForm from './components/WeatherForm';
import WeatherDisplay from './components/WeatherDisplay';
import WeatherForecast from './components/WeatherForecast';
import { formatCityLabel } from './utils/usStates';
import './App.css';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [cityLabel, setCityLabel] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function fetchWeather(city) {
    setIsLoading(true);
    setError(null);

    try {
      // enter city name to exact coordinates + state
      const geoResponse = await axios.get(
        `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`
      );

      if (geoResponse.data.length === 0) {
        throw new Error('City not found');
      }

      const location = geoResponse.data[0];
      const { lat, lon, name, state, country } = location;

      console.log('Resolved location:', location);
      setCityLabel(formatCityLabel(name, state, country));

      // current weather, using coordinates for accuracy
      const weatherResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
      );
      console.log(weatherResponse.data);
      setWeatherData(weatherResponse.data);

      // 5-day forecast, same coordinates
      const forecastResponse = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=imperial`
      );
      console.log(forecastResponse.data);
      setForecastData(forecastResponse.data);

      localStorage.setItem('last-city', city);
    } catch (err) {
      console.log(err);
      setWeatherData(null);
      setForecastData(null);
      setCityLabel('');
      setError('City not found. Please check the spelling and try again.');
    }

    setIsLoading(false);
  }

  useEffect(() => {
    const savedCity = localStorage.getItem('last-city');
    if (savedCity) {
      fetchWeather(savedCity);
    }
  }, []);

  return (
    <div className="App">
      <h1>Weather Forecast</h1>
      <WeatherForm onSearch={fetchWeather} />

      {isLoading && <p className="status-text">Loading weather data...</p>}
      {error && <p className="status-text error">{error}</p>}

      <WeatherDisplay weatherData={weatherData} cityLabel={cityLabel} />
      <WeatherForecast forecastData={forecastData} />
    </div>
  );
}

export default App;