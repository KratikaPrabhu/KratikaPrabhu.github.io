# 🌤 Stratus — Node.js Weather App

A clean, real-time weather app built with **Node.js + Express**, using the free [Open-Meteo API](https://open-meteo.com/) — no API key required.

---

## Features

- 🔍 Search any city in the world
- 🌡 Current temperature, feels-like, humidity, wind speed
- 📅 7-day forecast with weather icons
- 🆓 100% free API (no sign-up needed)

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
# Production
npm start

# Development (auto-restart on file changes)
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

---

## Project Structure

```
weather-app/
├── server.js        # Express server + API routes
├── package.json     # Dependencies & scripts
├── public/
│   └── index.html   # Frontend UI
└── README.md
```

---

## How It Works

1. User types a city name → frontend calls `/api/geocode`
2. Server fetches lat/lon from **Open-Meteo Geocoding API**
3. Frontend calls `/api/weather` with coordinates
4. Server fetches weather from **Open-Meteo Forecast API**
5. UI renders current conditions + 7-day forecast

---

## VS Code Tips

- Install the **REST Client** extension to test API routes
- Install **Nodemon** globally for hot-reload: `npm install -g nodemon`
- Use the built-in terminal: `` Ctrl + ` ``
