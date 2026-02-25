import axios from "axios";

/**

 * @param {string} city - City name
 * @param {string} date - Date in YYYY-MM-DD format
 * @returns {object} Weather data
 */
export const fetchWeather = async (city, date) => {
  try {
  
    if (!city || !date) {
      throw new Error("City and date are required");
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
   
      const parts = date.split("-");
      if (parts[0].length === 2) {
        const [day, month, year] = parts;
        date = `${year}-${month}-${day}`;
      } else {
        throw new Error("Date must be in YYYY-MM-DD format");
      }
    }

  
    const geoRes = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
      params: { name: city, count: 1 },
    });

    if (!geoRes.data.results || geoRes.data.results.length === 0) {
      throw new Error("City not found");
    }

    const { latitude, longitude, name, country } = geoRes.data.results[0];

  
    const weatherRes = await axios.get("https://archive-api.open-meteo.com/v1/archive", {
      params: {
        latitude,
        longitude,
        start_date: date,
        end_date: date,
        hourly:
          "temperature_2m,relativehumidity_2m,pressure_msl,weathercode,windspeed_10m,winddirection_10m",
        timezone: "auto",
      },
    });

    const hourly = weatherRes.data.hourly;

    if (!hourly || !hourly.temperature_2m?.length) {
      throw new Error("Weather data not available for this date");
    }

 
    return {
      type: "historical",
      city: `${name}, ${country}`,
      date,
      temperature: hourly.temperature_2m[0] ?? null,      
      windspeed: hourly.windspeed_10m[0] ?? null,
      winddirection: hourly.winddirection_10m[0] ?? null,
      weathercode: hourly.weathercode[0] ?? null,
    };
  } catch (error) {
    console.error("fetchWeather error:", error);
    throw new Error(error.response?.data?.reason || error.message || "API error");
  }
};