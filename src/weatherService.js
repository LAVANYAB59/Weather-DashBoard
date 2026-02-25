import axios from "axios";

export const fetchWeather = async (city) => {
  try {
    if (!city) {
      throw new Error("City is required");
    }
 
    const geoRes = await axios.get( "https://geocoding-api.open-meteo.com/v1/search",
      {
        params: {
          name: city,
          count: 1,
        },
      }
    );

    if (!geoRes.data.results || geoRes.data.results.length === 0) {
      throw new Error("City not found");
    }

    const { latitude, longitude, name, country } =
      geoRes.data.results[0];

    const weatherRes = await axios.get("https://api.open-meteo.com/v1/forecast",
      {
        params: {
          latitude: latitude,
          longitude: longitude,
          current_weather: true,
        },
      }
    );

    const current = weatherRes.data.current_weather;
    
    return {
      city: `${name}, ${country}`,
      temperature: current.temperature,
      windspeed: current.windspeed,
      winddirection: current.winddirection,
      weathercode: current.weathercode,
    };

  } catch (error) {
    console.error(error);
    throw new Error("City not found or API error");
  }
};