import { ref, computed } from 'vue';
import { fetchWeatherData } from '../services/weatherApi.js';
import { getWeatherTheme } from '../utils/weatherThemes.js';

export function useWeather() {
  const weatherData = ref(null);
  const isLoading = ref(false);
  const isRefreshing = ref(false);
  const errorMessage = ref(null);
  const currentQuery = ref('Bangkok');
  let activeRequestId = 0;
  
  // Persist temperature unit in localStorage if available
  const savedUnit = typeof localStorage !== 'undefined' ? localStorage.getItem('weather_temp_unit') : null;
  const unit = ref(savedUnit === 'F' ? 'F' : 'C');

  // Active atmospheric theme class for background lighting
  const themeClass = computed(() => {
    if (!weatherData.value || !weatherData.value.current) {
      return 'theme-clear-day';
    }
    return getWeatherTheme(weatherData.value.current.icon);
  });

  // Toggle temperature unit (°C <-> °F)
  const toggleUnit = () => {
    unit.value = unit.value === 'C' ? 'F' : 'C';
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('weather_temp_unit', unit.value);
    }
  };

  // Search by location name (e.g. "Bangkok", "Tokyo", "London")
  const searchLocation = async (query, silent = false) => {
    if (!query || query.trim() === '') {
      errorMessage.value = 'Please enter a city or location name.';
      return;
    }

    const trimmed = query.trim();
    currentQuery.value = trimmed;
    errorMessage.value = null;
    const currentReq = ++activeRequestId;

    if (!silent) {
      isLoading.value = true;
    } else {
      isRefreshing.value = true;
    }

    try {
      const data = await fetchWeatherData(trimmed);
      // Ensure only the latest request updates state
      if (currentReq === activeRequestId) {
        weatherData.value = data;
        if (data.apiError) {
          errorMessage.value = `Note: ${data.apiError} (Serving demo data)`;
        }
      }
    } catch (err) {
      if (currentReq === activeRequestId) {
        errorMessage.value = err.message || 'Failed to fetch weather data.';
      }
    } finally {
      if (currentReq === activeRequestId) {
        isLoading.value = false;
        isRefreshing.value = false;
      }
    }
  };

  // Refresh current active weather outlook
  const refresh = async () => {
    if (isRefreshing.value || isLoading.value) return;
    await searchLocation(currentQuery.value || 'Bangkok', true);
  };

  // Browser Geolocation API detection
  const fetchCurrentLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      errorMessage.value = 'Geolocation is not supported by your browser.';
      if (!weatherData.value) {
        searchLocation('Bangkok');
      }
      return;
    }

    isLoading.value = true;
    errorMessage.value = null;
    const currentReq = ++activeRequestId;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        if (currentReq !== activeRequestId) return;
        const { latitude, longitude } = position.coords;
        const coordQuery = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
        currentQuery.value = coordQuery;
        try {
          const data = await fetchWeatherData(coordQuery);
          if (currentReq === activeRequestId) {
            if (data.isMock) {
              data.resolvedAddress = `Current Location (${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°)`;
            }
            weatherData.value = data;
          }
        } catch (err) {
          if (currentReq === activeRequestId) {
            errorMessage.value = 'Could not retrieve weather for your coordinates.';
            if (!weatherData.value) searchLocation('Bangkok');
          }
        } finally {
          if (currentReq === activeRequestId) {
            isLoading.value = false;
          }
        }
      },
      (err) => {
        if (currentReq !== activeRequestId) return;
        console.warn('Geolocation denied or timed out:', err.message);
        isLoading.value = false;
        // If we don't have weather data yet, fallback to Bangkok
        if (!weatherData.value) {
          searchLocation('Bangkok');
        } else {
          errorMessage.value = 'Could not access device location.';
        }
      },
      { timeout: 5000, enableHighAccuracy: false }
    );
  };

  const clearError = () => {
    errorMessage.value = null;
  };

  return {
    weatherData,
    isLoading,
    isRefreshing,
    errorMessage,
    currentQuery,
    unit,
    themeClass,
    toggleUnit,
    searchLocation,
    refresh,
    fetchCurrentLocation,
    clearError,
  };
}
