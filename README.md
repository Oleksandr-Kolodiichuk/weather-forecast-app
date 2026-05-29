# Weather Forecast App

A full-stack weather forecast application: **React + TypeScript** on the frontend, **Node.js (Express) + TypeScript** on the backend. Fully containerized with **Docker**, no database, no user accounts - just open it, enter a city, and see the weather. Search history is stored locally in the browser via `localStorage`.

Weather data is provided by [WeatherAPI.com](https://www.weatherapi.com/).

The backend follows a **layered architecture** with clean separation of concerns and applies the DTO, Mapper, Service, and Dependency Injection patterns through a provider interface.

---

## Table of Contents

- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Quick Start](#quick-start)
- [Getting a WeatherAPI Key](#getting-a-weatherapi-key)
- [API Endpoints](#api-endpoints)
- [Tech Stack](#tech-stack)

---

## Architecture

### Backend - Layered Architecture

Dependencies point inward: outer layers know about inner layers, but never the other way around. The domain layer depends on nothing.

```
Presentation  ->  Application  ->  Domain  <-  Infrastructure
 (controllers,     (services,       (entities,    (WeatherApi
  routes,           DTO, mappers)    interfaces)    provider)
  middleware)
```

| Layer | Purpose | Contents |
|-------|---------|----------|
| **Domain** | Business entities and contracts (interfaces). Framework-agnostic. | `entities/Weather.ts`, `providers/IWeatherProvider.ts` |
| **Application** | Use cases and data transformation. | `services/WeatherService.ts`, `dto/`, `mappers/` |
| **Infrastructure** | Concrete provider implementation that calls WeatherAPI. | `providers/WeatherApiProvider.ts` |
| **Presentation** | HTTP layer: routes, controllers, Zod validation, error handling. | `controllers/`, `routes/`, `middleware/`, `errors/` |

Dependency wiring (composition root) happens in `app.ts`: a concrete `WeatherApiProvider` is instantiated and injected into the service via its constructor (Dependency Injection). If you ever need to swap WeatherAPI for another service, just write a new class implementing `IWeatherProvider` - no business logic changes required.

### Frontend - Separation of Concerns

```
api/        ->  low-level HTTP calls (axios)
services/   ->  facade over api/ and over localStorage (history)
hooks/      ->  state and logic (useWeather, useHistory, useLocalClock)
components/ ->  presentational components
pages/      ->  composition of components into pages
types/      ->  shared TypeScript types
utils/      ->  helpers (weather condition classifier)
styles/     ->  global CSS with animations
```

Search history lives in `localStorage` via `historyService` - no backend, no database.

---

## Project Structure

```
weather-forecast-app/
├── .env                    <- WeatherAPI key lives here
├── .gitignore
├── README.md
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── index.ts
│       ├── app.ts
│       ├── config/env.ts
│       ├── domain/
│       │   ├── entities/Weather.ts
│       │   └── providers/IWeatherProvider.ts
│       ├── application/
│       │   ├── dto/WeatherDto.ts
│       │   ├── services/WeatherService.ts
│       │   └── mappers/WeatherMapper.ts
│       ├── infrastructure/
│       │   └── providers/WeatherApiProvider.ts
│       └── presentation/
│           ├── controllers/WeatherController.ts
│           ├── routes/
│           ├── middleware/
│           └── errors/AppError.ts
└── frontend/
    ├── Dockerfile
    ├── nginx.conf
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── types/
        ├── api/
        ├── services/
        ├── hooks/
        ├── utils/
        ├── components/
        │   ├── SearchBar/
        │   ├── WeatherCard/
        │   ├── ForecastList/
        │   ├── HistoryPanel/
        │   ├── WeatherEffect/
        │   └── Loader/
        ├── pages/HomePage.tsx
        └── styles/global.css
```

---

## Quick Start

Requires **Docker** and **Docker Compose**.

```bash
docker compose up --build
```

That's it. The `.env` file at the project root is already populated with the API key - nothing extra to configure.

Open:

- **Frontend:** http://localhost:8080
- **Backend health-check:** http://localhost:4000/api/health

To stop:

```bash
docker compose down
```

### Running Without Docker

```bash
# Terminal 1 - backend
cd backend
npm install
WEATHER_API_KEY=YOUR_KEY npm run dev

# Terminal 2 - frontend
cd frontend
npm install
npm run dev
```

Frontend on http://localhost:5173, backend on http://localhost:4000.

---

## Getting a WeatherAPI Key

1. Go to https://www.weatherapi.com/ and click **Sign Up**.
2. Register and **confirm your email** - without email verification the key will not work.
3. In the Dashboard, copy your **API Key**.
4. Open the `.env` file at the project root and paste it into `WEATHER_API_KEY=...`.
5. Run `docker compose up --build`.

> **Important:** `.env` must sit at the **project root** (next to `docker-compose.yml`), not inside the `backend/` folder. Docker Compose reads variables only from the root `.env` and passes them into the backend container via the `environment:` block in `docker-compose.yml`. Putting the key inside `backend/.env` won't work when launching through Docker.

> The free WeatherAPI tier supports up to **3 days** of forecast, which is why the UI offers only 1, 2, or 3 days.

---

## Features

- **Layered architecture** with clear separation between Domain, Application, Infrastructure, and Presentation
- **Day / night theme** that switches automatically based on whether it's daytime in the searched city, with a smooth crossfade between two full-screen backgrounds
- **Live local clock** showing the actual time at the searched location, ticking every second
- **Animated weather effects** in the background that react to current conditions: rain drops, drifting snowflakes, moving clouds, sun rays, twinkling stars at night, fog layers, lightning flashes during thunderstorms
- **Recent searches** stored in `localStorage` with smooth scroll inside a fixed-height panel
- **Subtle micro-interactions**: floating weather icon, staggered card entrances, gradient text accents, hover transformations on forecast cards

---

## API Endpoints

Base path: `/api`

| Method | Path | Description | Parameters |
|--------|------|-------------|------------|
| `GET` | `/health` | Server health check | - |
| `GET` | `/weather/forecast` | Current weather + forecast | `q` (city, required), `days` (1–3) |

Example:

```bash
curl "http://localhost:4000/api/weather/forecast?q=Paris&days=3"
```

Response format:

```json
{
  "status": "success",
  "data": {
    "current": { "city": "Paris", "temperatureC": 18.0, "condition": "Sunny" },
    "forecast": [{ "date": "2026-05-29", "maxTempC": 21.0, "minTempC": 12.0 }]
  }
}
```

---

## Tech Stack

**Frontend:** React 18, TypeScript, Vite, Axios, CSS animations
**Backend:** Node.js, Express, TypeScript, Zod, Axios
**Infrastructure:** Docker, Docker Compose, Nginx
**History storage:** Browser `localStorage`
**External API:** WeatherAPI.com

---

Built by **Oleksandr Kolodiichuk**.