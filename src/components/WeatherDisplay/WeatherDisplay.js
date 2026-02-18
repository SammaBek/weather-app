import './WeatherDisplay.css';

const weatherConfig = {
  Sunny: { icon: '☀️', className: 'sunny' },
  Cloudy: { icon: '☁️', className: 'cloudy' },
  Rainy:  { icon: '🌧️', className: 'rainy'  },
};

function WeatherDisplay({ city, temperature, weather }) {
  const config = weatherConfig[weather] || { icon: '🌡️', className: 'default' };

  return (
    <div className={`weather-display ${config.className}`}>
      <div className="weather-icon">{config.icon}</div>
      <h2 className="city">{city}</h2>
      <p className="weather-info">{weather}</p>
      <span className="temperature-badge">{temperature}</span>
    </div>
  );
}

export default WeatherDisplay;
