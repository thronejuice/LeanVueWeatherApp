# Technical Design Specification: LeanVueWeatherApp

**Date:** 2026-08-19  
**Status:** Approved  
**Topic:** Modern Glassmorphism Weather Web Application (Vue 3 + Vite)

---

## 1. Overview & Objectives
The goal of this project is to build an aesthetically stunning, modern weather web application in Vue 3 that allows users to search for weather by city name or browser geolocation, inspect current conditions, and explore previous 24 hours as well as future 24 hours outlooks.

### Key Highlights
- **Style:** Modern Glassmorphism (frosted glass UI cards, backdrop blurs, dynamic ambient lighting that shifts based on weather conditions and time of day).
- **Interactive 24-Hour Periods:** Past 24 hours history and future 24 hours forecast with hourly temperature cards and rain probability indicator.
- **Reliable Data Flow:** Seamless integration with Visual Crossing Timeline API with automated fallback to rich realistic mock dataset when no API key is provided or when offline/rate-limited.
- **Micro-interactions & UX:** Skeleton loading screens, temperature unit toggle (°C / °F), refresh trigger, and smooth transitions.

---

## 2. Architecture & Tech Stack

### Tech Stack
- **Framework:** Vue 3 (`<script setup>` Composition API)
- **Build Tool:** Vite
- **Styling:** Modern CSS3 with Glassmorphic design tokens, CSS variables, and dynamic theme gradients
- **Icons:** `lucide-vue-next` (modern, lightweight SVG icons)
- **Weather API:** Visual Crossing Timeline API (`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline`)
- **State Management:** Reactive Composition API stores/composables (`useWeather.js`)

### Directory Structure
```text
LeanVueWeatherApp/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── main.css              # Global design system, glassmorphism tokens, animations
│   ├── components/
│   │   ├── Navbar.vue            # App header, title, unit switcher (°C/°F), refresh button
│   │   ├── SearchBar.vue         # Search input with clear button and Geolocation trigger
│   │   ├── CurrentWeather.vue    # Hero card for current weather conditions and metrics
│   │   ├── MetricsGrid.vue       # Wind speed, humidity, UV index, rain probability, pressure
│   │   ├── HourlyForecast.vue    # Tabbed/Slider for Past 24h & Future 24h hourly forecast
│   │   ├── HourlyCard.vue        # Individual hour pill card (time, icon, temp, rain bar)
│   │   ├── LoadingSkeleton.vue   # Shimmer effect skeleton state
│   │   └── ErrorAlert.vue        # Friendly notification toast for errors / mock data note
│   ├── composables/
│   │   └── useWeather.js         # Reactive weather state, fetch logic, caching, units
│   ├── services/
│   │   ├── weatherApi.js         # Visual Crossing API client
│   │   └── mockWeatherData.js    # Comprehensive mock data for instant testing
│   ├── utils/
│   │   ├── weatherThemes.js      # Theme mappings (sunny, rainy, cloudy, night, stormy)
│   │   └── formatters.js         # Date, time, temperature, and wind speed formatting
│   ├── App.vue                   # Root container with dynamic background atmospheric lighting
│   └── main.js                   # Application entry point
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## 3. Component Details & Data Flow

### 3.1 `useWeather` Composable State
- `currentCity`: String (e.g. "Bangkok, Thailand")
- `weatherData`: Object (contains current conditions, past 24 hours, and next 24 hours)
- `unit`: Ref<'C' | 'F'> (default: 'C')
- `isLoading`: Boolean
- `isRefreshing`: Boolean
- `errorMessage`: String | null
- `isMockMode`: Boolean
- `themeClass`: Computed string (`theme-sunny`, `theme-rainy`, `theme-cloudy`, `theme-stormy`, `theme-night`, etc.)

### 3.2 Visual Crossing API Timeline Integration
- **Endpoint Structure:**
  `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{location}/yesterday/tomorrow?unitGroup=metric&include=hours,current&key={API_KEY}&contentType=json`
- **Past 24 Hours extraction:** Filter hours from `yesterday` and `today` up to the current hour.
- **Future 24 Hours extraction:** Filter hours from `today` and `tomorrow` from the current hour forward.
- **Precipitation probability & wind speed:** Extracted from hourly and daily metrics.

### 3.3 Dynamic Atmosphere & Glassmorphism
- **Glassmorphism CSS rules:**
  - `background: rgba(255, 255, 255, 0.08)`
  - `backdrop-filter: blur(16px) saturate(180%)`
  - `border: 1px solid rgba(255, 255, 255, 0.15)`
  - `box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3)`
- **Dynamic themes:**
  - `Sunny`: Warm golden amber + cyan horizon glow
  - `Rainy / Drizzle`: Deep navy blue + teal mist glow
  - `Cloudy / Overcast`: Slate steel + cool gray aura
  - `Thunderstorm`: Violet dark navy + electric purple accent
  - `Clear Night`: Midnight indigo + star dust sheen

---

## 4. Error Handling & Edge Cases
1. **No API Key supplied:** App automatically serves realistic mock data with an informative badge ("Demo Data Mode - Add your API key in .env.local for live data").
2. **Invalid Location / City Not Found:** Catches 400/404 errors and displays a sleek warning toast without breaking the UI.
3. **Geolocation Denied:** Falls back smoothly to the default city (e.g., Bangkok / Tokyo) with an unobtrusive notice.
4. **Offline / Network Failure:** Displays retry button.

---

## 5. Verification & Testing Plan
1. **Build & Lint Check:** Run `npm run build` to verify Vue template compilation and bundle generation.
2. **Dev Server Run:** Launch `npm run dev -- --host` on WSL port 5173.
3. **Search Testing:** Test search for "London", "Tokyo", "Bangkok", and non-existent queries "xyz1234".
4. **24-Hour Periods Verification:** Verify past 24-hour cards and future 24-hour cards display chronological hours with weather icons and metrics.
5. **Geolocation & Refresh Testing:** Test geolocation fetch and refresh animation.
6. **Responsive Layout Check:** Mobile (375px), Tablet (768px), and Desktop (1440px) responsiveness.
