import React from "react";
import "./City.css";

const City = ({ data }) => {
  if (!data || !data.main || !data.weather) {
    return <p className="loading-text">Loading weather data...</p>;
  }

  return (
    <div className="city-card">
      <div className="city-header">
        <h2 className="city-title">{data.name}</h2>
      </div>
      <div className="city-body">
        <p className="city-temp">🌡️ {data.main.temp}°C</p>
        <p className="city-info">😌 Feels Like: {data.main.feels_like}°C</p>
        <p className="city-info">🌥️ Condition: {data.weather[0].description}</p>
        <p className="city-info">💧 Humidity: {data.main.humidity}%</p>
      </div>
    </div>
  );
};

export default City;
