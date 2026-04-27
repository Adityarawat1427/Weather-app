import React, { useState } from "react";
import "./index.css";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);

  const apiKey = process.env.REACT_APP_API_KEY;

  const getWeather = async () => {
    if (!city) return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
      const res = await fetch(url);
      const result = await res.json();

      setData(result);
      setCity("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Weather App 🌤️</h1>

        <div className="search">
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getWeather();
              }
            }}
          />
          <button onClick={getWeather}>Search</button>
        </div>

        <div className={`weather ${data && data.main ? "show" : ""}`}>
          {data && data.main ? (
            <>
              <img
                src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
                alt="weather icon"
              />
              <h2 className="temp">{data.main.temp}°C</h2>
              <h3 className="cityName">{data.name}</h3>
              <p className="weather-desc">{data.weather[0].description}</p>
            </>
          ) : (
            <>
              <h2 className="temp">--°C</h2>
              <h3 className="cityName">City</h3>
              <p className="weather-desc">Weather</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;