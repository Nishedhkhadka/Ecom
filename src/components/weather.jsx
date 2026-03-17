import { useEffect, useState } from "react";

function Weather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const res = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current_weather=true"
        );
        const data = await res.json();
        setWeather(data.current_weather);
        setLoading(false);
      } catch (error) {
        console.log("Weather fetch error:", error);
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) return <div className="weather">Loading weather...</div>;

  return (
    <section className="weather">
      <h2>Weather</h2>
      {weather ? (
        <>
          <p>Location: Kathmandu</p>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind Speed: {weather.windspeed} km/h</p>
          <p>Wind Direction: {weather.winddirection}°</p>
          <p>Time: {weather.time}</p>
        </>
      ) : (
        <p>Could not load weather data.</p>
      )}
    </section>
  );
}

export default Weather;