import React, { useEffect, useState } from "react";
import axios from "axios";

function ApiPage() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const apiKey = "a5bb75fd213c4e058dd202412250710";
    const city = "Salta";
    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&lang=es`;

    axios.get(url)
      .then((response) => {
        setWeather(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Cargando datos del clima...</p>;
  if (error) return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;
  if (!weather) return null;

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", textAlign: "center" }}>
      <h1>Clima actual en {weather.location.name} ☀️</h1>

      <div
        style={{
          display: "inline-block",
          background: "#f9f9f9",
          padding: "1.5rem",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          maxWidth: "350px",
          marginTop: "1rem",
        }}
      >
        <img
          src={weather.current.condition.icon}
          alt={weather.current.condition.text}
          style={{ width: "100px", marginBottom: "1rem" }}
        />
        <p><strong>Condición:</strong> {weather.current.condition.text}</p>
        <p><strong>Temperatura:</strong> {weather.current.temp_c} °C</p>
        <p><strong>Sensación térmica:</strong> {weather.current.feelslike_c} °C</p>
        <p><strong>Humedad:</strong> {weather.current.humidity}%</p>
        <p><strong>Viento:</strong> {weather.current.wind_kph} km/h</p>
        <p><strong>Última actualización:</strong> {weather.current.last_updated}</p>
      </div>
    </div>
  );
}

export default ApiPage;