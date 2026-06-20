function WeatherCard({ weather }) {
  if (!weather) return null;

  const iconCode = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  const sunrise = new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const sunset = new Date(weather.sys.sunset * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="weather-card">
      <h2>
        📍 {weather.name}, {weather.sys.country}
      </h2>

      <img src={iconUrl} alt="weather icon" className="weather-icon" />

      <h1>{Math.round(weather.main.temp)}°C</h1>
      <p className="weather-desc">{weather.weather[0].description}</p>

      <div className="weather-details">
        <div className="detail-box">💧 Humidity: {weather.main.humidity}%</div>
        <div className="detail-box">🌬 Wind: {weather.wind.speed} km/h</div>
        <div className="detail-box">🌡 Feels Like: {Math.round(weather.main.feels_like)}°C</div>
        <div className="detail-box">📊 Pressure: {weather.main.pressure} hPa</div>
        <div className="detail-box">🌅 Sunrise: {sunrise}</div>
        <div className="detail-box">🌇 Sunset: {sunset}</div>
      </div>
    </div>
  );
}

export default WeatherCard;