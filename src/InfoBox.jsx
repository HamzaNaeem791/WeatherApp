import "./InfoBox.css";
export default function InfoBox({ info }) {
  const getWeatherImage = () => {
    const condition = info.weather.toLowerCase();

    if (condition.includes("cloud"))
      return "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=400&q=80";
    if (condition.includes("rain"))
      return "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80";
    if (condition.includes("snow"))
      return "https://images.unsplash.com/photo-1608889172448-3a2e4c71f6e0?auto=format&fit=crop&w=400&q=80";
    if (condition.includes("clear"))
      return "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=400&q=80";
    if (info.temp <= 15)
      return "https://images.unsplash.com/photo-1608889172725-3476b0b6d036?auto=format&fit=crop&w=400&q=80";
    if (info.temp >= 30)
      return "https://images.unsplash.com/photo-1504376379680-a7d8e5ee19f9?auto=format&fit=crop&w=400&q=80";

    return "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=400&q=80"; // default
  };

  return (
    <div className="infobox">
      <img src={getWeatherImage()} alt={info.weather} />
      <h2>
        {info.city}, {info.country}
      </h2>
      <p>🌡 Temperature: {info.temp} °C</p>
      <p>⬇ Min: {info.temp_min} °C | ⬆ Max: {info.temp_max} °C</p>
      <p>💧 Humidity: {info.humidity} %</p>
      <p>🤔 Feels Like: {info.feelslike} °C</p>
      <p>🌤 Weather: {info.weather}</p>
    </div>
  );
}
