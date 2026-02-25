import { useState } from "react";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";
import TemperatureChart from "./TemperatureChart";
import { fetchWeather } from "./weatherService";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");

 const handleSearch = async (city) => {
  try {
    setError("");
    setWeather(null);
    const data = await fetchWeather(city);
    setWeather(data);

  } catch (err) {
    setError(err.message);
  }
};

  return (
    <div className="app-container">
      <h1 className="app-title">Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      {error && <p className="error-text">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
      {forecast && <TemperatureChart forecast={forecast} />}
    </div>
  );
}

export default App;