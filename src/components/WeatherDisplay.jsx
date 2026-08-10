import Card from './UI/Card';
import './WeatherDisplay.css';

function WeatherDisplay(props) {
  const { weatherData, cityLabel } = props;

  if (!weatherData) {
    return null;
  }

  function formatTime(unixSeconds) {
    if (!unixSeconds) return '—';
    const date = new Date(unixSeconds * 1000);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  return (
    <Card className="weather-display">
      <h2>{cityLabel}</h2>

      {weatherData.weather?.[0]?.icon && (
        <img
          className="weather-icon"
          src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
          alt={weatherData.weather[0].description || 'weather icon'}
        />
      )}

      <p className="temp">{Math.round(weatherData.main?.temp)}°F</p>
      <p className="description">{weatherData.weather?.[0]?.description}</p>

      <div className="details-grid">
        <div className="detail">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{Math.round(weatherData.main?.feels_like)}°F</span>
        </div>
        <div className="detail">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{weatherData.main?.humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{weatherData.wind?.speed} mph</span>
        </div>
        <div className="detail">
          <span className="detail-label">Sunrise</span>
          <span className="detail-value">{formatTime(weatherData.sys?.sunrise)}</span>
        </div>
        <div className="detail">
          <span className="detail-label">Sunset</span>
          <span className="detail-value">{formatTime(weatherData.sys?.sunset)}</span>
        </div>
      </div>
    </Card>
  );
}

export default WeatherDisplay;