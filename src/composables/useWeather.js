import { ref, computed } from 'vue';
import { fetchWeatherData } from '../services/weatherApi.js';
import { getWeatherTheme } from '../utils/weatherThemes.js';

export function useWeather() {
  const weatherData = ref(null);
  const isLoading = ref(false);
  const isRefreshing = ref(false);
  const errorMessage = ref(null);
  const currentQuery = ref('Bangkok');
  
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

  // Search by location name (e.g. "Tokyo", "London", "Bangkok")
  const searchLocation = async (query, silent = false) => {
    if (!query || query.trim() === '') {
      errorMessage.value = 'Please enter a city or location name.';
      return;
    }

    const trimmed = query.trim();
    currentQuery.value = trimmed;
    errorMessage.value = null;

    if (!silent) {
      isLoading.value = true;
    } else {
      isRefreshing.value = true;
    }

    try {
      const data = await fetchWeatherData(trimmed);
      weatherData.value = data;
      if (data.apiError) {
        errorMessage.value = `Note: ${data.apiError} (Serving realistic demo data)`;
      }
    } catch (err) {
      errorMessage.value = err.message || 'Failed to fetch weather data.';
    } finally {
      isLoading.value = false;
      isRefreshing.value = false;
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
      errorMessage.value = 'Geolocation is not supported by your browser. Using default location.';
      searchLocation('Bangkok');
      return;
    }

    isLoading.value = true;
    errorMessage.value = null;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const coordQuery = `${latitude.toFixed(4)},${longitude.toFixed(4)}`;
        currentQuery.value = coordQuery;
        try {
          const data = await fetchWeatherData(coordQuery);
          // If mock returned, give it a nice label
          if (data.isMock) {
            data.resolvedAddress = `Current Location (${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°)`;
          }
          weatherData.value = data;
        } catch (err) {
          errorMessage.value = 'Could not retrieve weather for your current coordinates.';
        } finally {
          isLoading.value = false;
        }
      },
      (err) => {
        console.warn('Geolocation denied or failed:', err.message);
        errorMessage.value = 'Location access denied or unavailable. Showing Bangkok as default.';
        searchLocation('Bangkok');
      },
      { timeout: 8000, enableHighAccuracy: true }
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
