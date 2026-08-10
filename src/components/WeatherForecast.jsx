import Card from './UI/Card';
import './WeatherForecast.css';

function WeatherForecast(props) {
  const { forecastData } = props;

  if (!forecastData) {
    return null;
  }

  // Since the forecast API returns data in 3-hour steps (about 40 entries over 5 days).
  // We are focusing on one entry per day, specifically the one closest to midday.
  const dailyForecasts = forecastData.list.filter((entry) =>
    entry.dt_txt.includes('12:00:00')
  );

  function formatDay(dtTxt) {
    const date = new Date(dtTxt);
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  }

  return (
    <div className="forecast-container">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {dailyForecasts.map((day) => (
          <Card key={day.dt} className="forecast-day">
            <p className="forecast-date">{formatDay(day.dt_txt)}</p>
            {day.weather?.[0]?.icon && (
              <img
                className="forecast-icon"
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                alt={day.weather[0].description || 'forecast icon'}
              />
            )}
            <p className="forecast-temp">{Math.round(day.main?.temp)}°F</p>
            <p className="forecast-description">{day.weather?.[0]?.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default WeatherForecast;