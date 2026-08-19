import { generateMockWeather } from './mockWeatherData.js';

const API_BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

/**
 * Extract 24 hours of history and 24 hours of forecast from Visual Crossing 3-day payload
 */
export function processTimelineData(rawApiData) {
  const days = rawApiData.days || [];
  const currentConditions = rawApiData.currentConditions || {};
  
  // Aggregate all hours across the days (typically yesterday, today, tomorrow)
  const allHours = [];
  days.forEach((day) => {
    const dateStr = day.datetime;
    (day.hours || []).forEach((h) => {
      // Calculate epoch timestamp for comparison
      const hourEpoch = h.datetimeEpoch ? h.datetimeEpoch * 1000 : new Date(`${dateStr}T${h.datetime}`).getTime();
      allHours.push({
        ...h,
        date: dateStr,
        timestamp: hourEpoch,
      });
    });
  });

  // Current reference epoch
  const currentEpoch = currentConditions.datetimeEpoch
    ? currentConditions.datetimeEpoch * 1000
    : Date.now();

  // Find index of the hour closest to current time
  let closestIndex = 0;
  let minDiff = Infinity;
  allHours.forEach((h, idx) => {
    const diff = Math.abs(h.timestamp - currentEpoch);
    if (diff < minDiff) {
      minDiff = diff;
      closestIndex = idx;
    }
  });

  // Extract previous 24 hours (before closestIndex)
  const pastStartIndex = Math.max(0, closestIndex - 24);
  const past24Hours = allHours.slice(pastStartIndex, closestIndex);

  // Extract future 24 hours (after closestIndex)
  const future24Hours = allHours.slice(closestIndex + 1, closestIndex + 25);

  return {
    isMock: false,
    resolvedAddress: rawApiData.resolvedAddress || rawApiData.address || 'Unknown Location',
    timezone: rawApiData.timezone,
    description: rawApiData.description,
    current: {
      temp: currentConditions.temp,
      feelslike: currentConditions.feelslike,
      conditions: currentConditions.conditions,
      icon: currentConditions.icon,
      humidity: currentConditions.humidity,
      windspeed: currentConditions.windspeed,
      precipprob: currentConditions.precipprob || 0,
      uvindex: currentConditions.uvindex,
      pressure: currentConditions.pressure,
      visibility: currentConditions.visibility,
      datetime: currentConditions.datetime,
      datetimeEpoch: currentConditions.datetimeEpoch,
    },
    past24Hours,
    future24Hours,
  };
}

/**
 * Fetch weather from Visual Crossing API with fallback to mock data
 */
export async function fetchWeatherData(locationQuery = 'Bangkok') {
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  if (!apiKey || apiKey.trim() === '') {
    // Provide instant rich mock data
    return generateMockWeather(locationQuery);
  }

  try {
    // Visual Crossing endpoint fetching yesterday to tomorrow for 48h coverage
    const url = `${API_BASE_URL}/${encodeURIComponent(locationQuery)}/yesterday/tomorrow?unitGroup=metric&include=hours,current,days&key=${apiKey}&contentType=json`;
    
    const response = await fetch(url);
    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        throw new Error(`Location "${locationQuery}" not found.`);
      }
      if (response.status === 429) {
        throw new Error('API request limit reached. Falling back to Demo Mode.');
      }
      throw new Error(`Weather service error (${response.status})`);
    }

    const rawData = await response.json();
    return processTimelineData(rawData);
  } catch (err) {
    console.warn('API call failed, falling back to mock weather data:', err.message);
    const mock = generateMockWeather(locationQuery);
    mock.apiError = err.message;
    return mock;
  }
}
