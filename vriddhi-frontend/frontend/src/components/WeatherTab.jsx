import React from "react";

const WeatherTab = ({ weather }) => {
  if (!weather) return <div>Loading weather...</div>;

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-xl font-semibold mb-4">Weather Information</h3>

      <p><strong>City:</strong> {weather.city}</p>
      <p><strong>Temperature:</strong> {weather.temperature} °C</p>
      <p><strong>Feels Like:</strong> {weather.feels_like} °C</p>
      <p><strong>Humidity:</strong> {weather.humidity}%</p>
      <p><strong>Condition:</strong> {weather.condition}</p>
    </div>
  );
};

export default WeatherTab;
