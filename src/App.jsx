import { useEffect, useState } from "react";
import "./styles/App.css";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import { getWeather, getForecast } from "./services/weatherApi";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);

  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError("");

      const weatherData = await getWeather(city);
      const forecastData = await getForecast(city);

      setWeather(weatherData);
      setForecast(forecastData);

      setHistory((prev) => {
        const updated = [city, ...prev.filter((item) => item.toLowerCase() !== city.toLowerCase())];
        return updated.slice(0, 5);
      });
    } catch (err) {
      setError("City not found. Please try again.");
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch("Rajkot");
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div
  className={`app ${darkMode ? "dark" : ""} ${
    weather?.weather[0].main === "Rain"
      ? "rain-bg"
      : weather?.weather[0].main === "Clouds"
      ? "cloud-bg"
      : weather?.weather[0].main === "Clear"
      ? "clear-bg"
      : ""
  }`}
>
      <h1>🌤 React Weather Hub</h1>

      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <p className="live-time">
        {currentTime.toLocaleDateString("en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })}{" "}
        |{" "}
        {currentTime.toLocaleTimeString()}
      </p>

      <SearchBar onSearch={handleSearch} />

      {history.length > 0 && (
        <div className="search-history">
          <h3>Recent Searches</h3>
          <div className="history-buttons">
            {history.map((city, index) => (
              <button key={index} onClick={() => handleSearch(city)}>
                {city}
              </button>
            ))}
          </div>
        </div>
      )}

      {loading && <p className="loading">Loading weather...</p>}
      {error && <p className="error">{error}</p>}

      <WeatherCard weather={weather} />
      <ForecastCard forecast={forecast} />
    </div>
  );
}

export default App;