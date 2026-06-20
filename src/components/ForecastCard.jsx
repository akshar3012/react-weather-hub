 function ForecastCard({ forecast }) {
  if (!forecast || !forecast.list) return null;

  // take one forecast per day (every 8 items = 24 hours)
  const dailyForecast = forecast.list.filter((item, index) => index % 8 === 0);

  return (
    <div className="forecast-section">
      <h2 className="forecast-title">5-Day Forecast</h2>

      <div className="forecast-grid">
        {dailyForecast.slice(0, 5).map((item, index) => {
          const date = new Date(item.dt_txt).toLocaleDateString("en-US", {
            weekday: "short",
          });

          const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

          return (
            <div className="forecast-card" key={index}>
              <h3>{date}</h3>
              <img src={icon} alt="forecast icon" />
              <p>{Math.round(item.main.temp)}°C</p>
              <p className="forecast-desc">{item.weather[0].description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ForecastCard;