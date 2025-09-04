import { useState } from "react";
import InfoBox from "./infoBox";
import SearchBox from "./SearchBox";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [weatherinfo, setWeatherinfo] = useState({
    city: "Delhi",
    country: "IN",
    temp: 29,
    temp_min: 27,
    temp_max: 31,
    humidity: 78,
    feelslike: 28,
    weather: "haze",
  });

  let updateWeatherInfo = (info) => {
    setWeatherinfo(info);
  };

  return (
    <div className="weather-app">
      {/* Left Side */}
      <div className="left-panel">
        <h1>Weather App</h1>
        <h2>Search for Weather</h2>
        <SearchBox updateWeatherInfo={updateWeatherInfo} />
      </div>

      {/* Right Side */}
      <div className="weather-card">
        <InfoBox info={weatherinfo} />
      </div>
    </div>
  );
}