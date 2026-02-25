function WeatherCard({ weather }) {
  if (!weather) return null;


  let formattedDate = weather.date;

  if (weather.date) {
    const parts = weather.date.split("-");

    let safeDate;

    if (parts[0].length === 2) {
      const [day, month, year] = parts;
      safeDate = `${year}-${month}-${day}`;
    } else {
      safeDate = weather.date;
    }

    const dateObj = new Date(safeDate);

    if (!isNaN(dateObj)) {
      formattedDate = dateObj.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    }
  }

  return (
    <div className="weather-card">
      <h2>{weather.city}</h2>
      <p>{formattedDate}</p>

      <div className="weather-grid">
        <div>Temperature: {weather.temperature}°C</div>
        <div>Wind Speed:{weather.windspeed} km/h</div>
        <div>Wind Direction: {weather.winddirection}</div>
      </div>
    </div>
  );
}

export default WeatherCard;