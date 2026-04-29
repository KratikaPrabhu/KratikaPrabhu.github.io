const express = require("express");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

// Geocoding: city name → lat/lon using Open-Meteo geocoding API
app.get("/api/geocode", async (req, res) => {
  const { city } = req.query;
  if (!city) return res.status(400).json({ error: "City is required" });

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const response = await fetch(url);
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return res.status(404).json({ error: "City not found" });
    }

    const { latitude, longitude, name, country } = data.results[0];
    res.json({ latitude, longitude, name, country });
  } catch (err) {
    res.status(500).json({ error: "Geocoding failed" });
  }
});

// Weather: lat/lon → current + 7-day forecast
app.get("/api/weather", async (req, res) => {
  const { lat, lon, city } = req.query;
  if (!lat || !lon) return res.status(400).json({ error: "lat and lon are required" });

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
      `&timezone=auto&forecast_days=7`;

    const response = await fetch(url);
    const data = await response.json();

    res.json({ ...data, cityName: city || "Unknown" });
  } catch (err) {
    res.status(500).json({ error: "Weather fetch failed" });
  }
});

app.listen(PORT, () => {
  console.log(`\n🌤  Weather App running at http://localhost:${PORT}\n`);
});
