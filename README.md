# PRODIGY_WD_04 — Weather App

**Task 4** of my Web Development internship at **Prodigy InfoTech** (March 2026).

A weather application that fetches live conditions and a 7-day forecast by city search or device geolocation — built with vanilla HTML, CSS, and JavaScript.

## The task

Build a weather web application that:

- fetches real weather data from an API
- lets users search by city name
- optionally detects the user's location
- displays temperature and conditions clearly

## What I built

**Advanced Weather App** — search any city, or tap the 📍 button to use your current location.

Features:

- **City search** — look up weather anywhere by name
- **Geolocation** — one tap for local weather via the browser Geolocation API
- **Current conditions** — weather icon, city name, temperature, and description
- **7-day forecast** — extended outlook rendered as a row of forecast cards
- **Live API data** — real weather, fetched asynchronously

## Tech stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 |
| Logic | Vanilla JavaScript (`fetch`, async/await) |
| Data | Weather API |
| Location | Browser Geolocation API |

No frameworks or libraries.

## Project structure

```
├── index.html    # Search bar, current conditions, forecast container
├── style.css     # Layout and forecast card styling
└── script.js     # API calls, geolocation, DOM rendering
```

## Setup

This app calls a weather API, so it needs an API key.

1. Get a free key from your weather provider (e.g. [OpenWeatherMap](https://openweathermap.org/api))
2. Open `script.js` and set your key in the API key constant near the top
3. Open `index.html`, or serve locally:

```bash
python -m http.server 8000
```

> **Note:** Geolocation requires `http://localhost` or HTTPS — browsers block it on the `file://` protocol.

## What I practised

- Consuming a third-party REST API with `fetch` and async/await
- Handling the asynchronous, permission-based Geolocation API, including the case where a user denies access
- Rendering a variable number of forecast cards from an API response
- Error handling for invalid city names and failed requests
- Mapping API condition codes to the right weather icons

## Author

**Syed Nasir** — [GitHub](https://github.com/SyedNasir165) · [LinkedIn](https://www.linkedin.com/in/syednasir21/)
