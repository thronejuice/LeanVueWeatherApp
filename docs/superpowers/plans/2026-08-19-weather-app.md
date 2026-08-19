# LeanVueWeatherApp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a modern, glassmorphic Vue 3 Weather Web Application that displays current weather, past 24-hour history, and future 24-hour forecast with geolocation, search, and refresh capabilities.

**Architecture:** A Vue 3 SPA built with Vite and Composition API (`<script setup>`). Uses a modular service layer (`weatherApi.js` + `mockWeatherData.js`) connecting to Visual Crossing Timeline API with automatic offline/demo fallback, an atmosphere theme system driven by CSS variables, and a reactive state composable (`useWeather.js`).

**Tech Stack:** Vue 3, Vite, Modern Glassmorphism CSS, `lucide-vue-next` icons, Vitest for unit testing.

## Global Constraints
- Must run cleanly on Linux / WSL environment (`node v18+`, `npm`).
- Vite dev server must support `--host` binding.
- Dynamic atmosphere colors with smooth CSS transitions.
- Fully supports °C and °F switching.
- Graceful error handling for missing API keys, invalid cities, or denied geolocation.

---

### Task 1: Project Scaffolding & Configuration

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.js`
- Create: `.env.example`
- Create: `.gitignore`

**Interfaces:**
- Consumes: None
- Produces: Runnable Vite + Vue 3 project structure with `lucide-vue-next` and `vitest`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "lean-vue-weather-app",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "lucide-vue-next": "^0.344.0",
    "vue": "^3.4.21"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^5.0.4",
    "vite": "^5.1.6",
    "vitest": "^1.3.1"
  }
}
```

- [ ] **Step 2: Create `vite.config.js`**

```javascript
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    host: true,
    port: 5173,
  },
  test: {
    environment: 'happy-dom',
  },
});
```

- [ ] **Step 3: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="LeanVueWeatherApp - Real-time weather, 24-hour past history, and future forecast" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <title>Atmosphere • Modern Weather App</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

- [ ] **Step 4: Create `.gitignore` and `.env.example`**

```gitignore
node_modules
dist
dist-ssr
*.local
.env.local
.DS_Store
```

- [ ] **Step 5: Run `npm install` and verify dependencies**

Run: `npm install`
Expected: Dependencies installed without errors.

---

### Task 2: Design System & Glassmorphic CSS Engine

**Files:**
- Create: `src/assets/main.css`
- Create: `public/favicon.svg`

**Interfaces:**
- Consumes: None
- Produces: Global CSS styling, glassmorphism tokens, weather theme classes (`theme-clear-day`, `theme-clear-night`, `theme-rain`, `theme-cloudy`, `theme-thunderstorm`, `theme-snow`), and animations.

- [ ] **Step 1: Create `src/assets/main.css`**
Implement modern CSS with CSS variables for glassmorphism, responsive grid, dynamic weather backdrops, custom scrollbars, and keyframe animations (`pulse`, `float`, `shimmer`).

- [ ] **Step 2: Create `public/favicon.svg`**
Vector weather icon for tab branding.

- [ ] **Step 3: Verify CSS loading in Vite**

---

### Task 3: Utility Functions & Formatters (with Unit Tests)

**Files:**
- Create: `src/utils/formatters.js`
- Create: `src/utils/weatherThemes.js`
- Test: `tests/utils/formatters.test.js`

**Interfaces:**
- Consumes: Raw temperature, time strings, speed, condition codes
- Produces:
  - `formatTemp(celsius, unit)`: Formats temp into °C or °F
  - `formatHour(timeStr)`: Formats "14:00:00" into "2:00 PM"
  - `formatDate(dateStr)`: Formats "2026-08-19" into "Wed, Aug 19"
  - `getWeatherTheme(icon, condition)`: Returns theme identifier and Lucide icon name

- [ ] **Step 1: Write Unit Test `tests/utils/formatters.test.js`**
- [ ] **Step 2: Run test to verify it fails**
- [ ] **Step 3: Implement `src/utils/formatters.js` & `src/utils/weatherThemes.js`**
- [ ] **Step 4: Run test to verify it passes**
- [ ] **Step 5: Commit**

---

### Task 4: Weather API Service & Mock Data Fallback

**Files:**
- Create: `src/services/mockWeatherData.js`
- Create: `src/services/weatherApi.js`
- Test: `tests/services/weatherApi.test.js`

**Interfaces:**
- Consumes: `VITE_WEATHER_API_KEY` (optional)
- Produces:
  - `fetchWeather(location)`: Returns parsed weather payload with `current`, `past24Hours`, `future24Hours`, `address`, `alerts`
  - `generateMockWeather(location)`: Returns realistic 48-hour timeline data for any requested city

- [ ] **Step 1: Create realistic mock dataset generator `src/services/mockWeatherData.js`**
- [ ] **Step 2: Create API integration layer `src/services/weatherApi.js`**
- [ ] **Step 3: Write test in `tests/services/weatherApi.test.js`**
- [ ] **Step 4: Run test to verify API parsing and fallback logic**
- [ ] **Step 5: Commit**

---

### Task 5: Reactive State Composable (`useWeather.js`)

**Files:**
- Create: `src/composables/useWeather.js`
- Test: `tests/composables/useWeather.test.js`

**Interfaces:**
- Consumes: `weatherApi.js`
- Produces:
  - `state`: `{ data, loading, refreshing, error, isMock, query, unit, theme }`
  - `methods`: `{ searchCity(name), refresh(), toggleUnit(), fetchCurrentLocation() }`

- [ ] **Step 1: Write composable test `tests/composables/useWeather.test.js`**
- [ ] **Step 2: Implement `src/composables/useWeather.js`**
- [ ] **Step 3: Run test to verify state updates, toggleUnit, and refresh behavior**
- [ ] **Step 4: Commit**

---

### Task 6: UI Components (Glassmorphism & Micro-animations)

**Files:**
- Create: `src/components/Navbar.vue`
- Create: `src/components/SearchBar.vue`
- Create: `src/components/CurrentWeather.vue`
- Create: `src/components/MetricsGrid.vue`
- Create: `src/components/HourlyForecast.vue`
- Create: `src/components/HourlyCard.vue`
- Create: `src/components/LoadingSkeleton.vue`
- Create: `src/components/ErrorAlert.vue`

**Interfaces:**
- Consumes: `useWeather` composable, `lucide-vue-next` icons, `formatters.js`
- Produces: Reusable, responsive glassmorphic weather presentation components

- [ ] **Step 1: Build `Navbar.vue`** (Branding, Refresh button with spin animation, °C/°F switch pill)
- [ ] **Step 2: Build `SearchBar.vue`** (Input with instant submit, clear button, and Geolocation icon)
- [ ] **Step 3: Build `CurrentWeather.vue`** (Hero card: temperature, condition name, high/low, feel-like temp, time)
- [ ] **Step 4: Build `MetricsGrid.vue`** (Wind speed & direction, Rain probability, Humidity, UV Index, Air Pressure, Visibility)
- [ ] **Step 5: Build `HourlyForecast.vue` & `HourlyCard.vue`** (Tab switcher for "Previous 24 Hours" vs "Next 24 Hours", horizontal scroll carousel with rain probability progress bars)
- [ ] **Step 6: Build `LoadingSkeleton.vue` & `ErrorAlert.vue`** (Shimmer skeleton loader + dismissible toast notifications)

---

### Task 7: Application Assembly & Dynamic Theme Engine

**Files:**
- Modify: `src/App.vue`
- Modify: `src/main.js`

**Interfaces:**
- Consumes: All components from Task 6 and `useWeather`
- Produces: Complete, interactive Weather App with atmospheric ambient lighting and sound/visual transitions.

- [ ] **Step 1: Assemble `src/App.vue`**
- [ ] **Step 2: Connect `src/main.js`**
- [ ] **Step 3: Verify initial load with Geolocation / default city**

---

### Task 8: Verification & WSL Testing

**Files:**
- Test all components and builds

- [ ] **Step 1: Run all unit tests** (`npm test`)
- [ ] **Step 2: Run production build check** (`npm run build`)
- [ ] **Step 3: Test local dev server on WSL** (`npm run dev -- --host`)
- [ ] **Step 4: Commit final changes**
