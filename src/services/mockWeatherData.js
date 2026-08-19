/**
 * Comprehensive realistic mock weather data generator
 * Ensures full offline testability and out-of-the-box functionality
 */

const PRESET_LOCATIONS = {
  bangkok: {
    address: 'Bangkok, Thailand',
    temp: 32,
    feelslike: 37,
    conditions: 'Partly Cloudy with Humid Heat',
    icon: 'partly-cloudy-day',
    humidity: 72,
    windspeed: 12.5,
    precipprob: 30,
    uvindex: 8,
    pressure: 1009,
    visibility: 10,
  },
  tokyo: {
    address: 'Tokyo, Japan',
    temp: 18,
    feelslike: 17,
    conditions: 'Clear Sky & Crisp Breeze',
    icon: 'clear-day',
    humidity: 48,
    windspeed: 14.2,
    precipprob: 5,
    uvindex: 5,
    pressure: 1016,
    visibility: 16,
  },
  london: {
    address: 'London, United Kingdom',
    temp: 14,
    feelslike: 13,
    conditions: 'Light Rain & Overcast',
    icon: 'rain',
    humidity: 86,
    windspeed: 21.0,
    precipprob: 75,
    uvindex: 2,
    pressure: 1004,
    visibility: 8,
  },
  newyork: {
    address: 'New York, United States',
    temp: 22,
    feelslike: 22,
    conditions: 'Sunny with Gentle Breeze',
    icon: 'clear-day',
    humidity: 55,
    windspeed: 16.0,
    precipprob: 10,
    uvindex: 6,
    pressure: 1013,
    visibility: 15,
  }
};

/**
 * Generate 24 hours of hourly data relative to reference hour
 */
function generateHourlySequence(baseTemp, baseIcon, baseRain, isPast = false) {
  const hours = [];
  const now = new Date();
  const currentHour = now.getHours();

  for (let i = 1; i <= 24; i++) {
    const targetHourDate = new Date(now.getTime() + (isPast ? -i : i) * 60 * 60 * 1000);
    const hourNum = targetHourDate.getHours();
    const timeStr = `${String(hourNum).padStart(2, '0')}:00:00`;
    const dateStr = targetHourDate.toISOString().split('T')[0];

    // Subtle sinusoidal variation across day/night
    const tempVar = Math.sin((hourNum - 6) * (Math.PI / 12)) * 4;
    const temp = Math.round((baseTemp + tempVar) * 10) / 10;
    
    // Slight rain probability fluctuation
    const rainVar = Math.max(0, Math.min(100, Math.round(baseRain + (Math.sin(i) * 15))));

    let icon = baseIcon;
    if (hourNum < 6 || hourNum >= 19) {
      icon = baseIcon.includes('rain') ? 'rain' : 'clear-night';
    }

    hours.push({
      datetime: timeStr,
      date: dateStr,
      timestamp: targetHourDate.getTime(),
      temp: temp,
      feelslike: Math.round((temp + (baseTemp > 25 ? 3 : -1)) * 10) / 10,
      humidity: Math.min(98, Math.max(30, Math.round(60 + Math.cos(i) * 20))),
      windspeed: Math.max(2, Math.round((10 + Math.sin(i * 2) * 8) * 10) / 10),
      precipprob: rainVar,
      conditions: rainVar > 50 ? 'Showers' : (icon === 'clear-night' ? 'Clear Night' : (baseTemp > 25 ? 'Partly Cloudy' : 'Fair')),
      icon: icon,
    });
  }

  // If past hours, reverse array to display in chronological order (-24h to -1h)
  if (isPast) {
    hours.reverse();
  }

  return hours;
}

export function generateMockWeather(locationQuery = 'Bangkok') {
  const queryLower = (locationQuery || '').toLowerCase().replace(/[^a-z]/g, '');
  
  let baseConfig = PRESET_LOCATIONS.bangkok;
  for (const key of Object.keys(PRESET_LOCATIONS)) {
    if (queryLower.includes(key)) {
      baseConfig = PRESET_LOCATIONS[key];
      break;
    }
  }

  // Format nice location label if custom query
  let address = baseConfig.address;
  if (!PRESET_LOCATIONS[queryLower]) {
    const formattedQuery = locationQuery.trim().charAt(0).toUpperCase() + locationQuery.trim().slice(1);
    address = `${formattedQuery} (Demo Station)`;
  }

  const past24Hours = generateHourlySequence(baseConfig.temp, baseConfig.icon, baseConfig.precipprob, true);
  const future24Hours = generateHourlySequence(baseConfig.temp, baseConfig.icon, baseConfig.precipprob, false);

  return {
    isMock: true,
    resolvedAddress: address,
    timezone: 'Asia/Bangkok',
    current: {
      temp: baseConfig.temp,
      feelslike: baseConfig.feelslike,
      conditions: baseConfig.conditions,
      icon: baseConfig.icon,
      humidity: baseConfig.humidity,
      windspeed: baseConfig.windspeed,
      precipprob: baseConfig.precipprob,
      uvindex: baseConfig.uvindex,
      pressure: baseConfig.pressure,
      visibility: baseConfig.visibility,
      datetime: new Date().toLocaleTimeString('en-US', { hour12: false }),
      datetimeEpoch: Math.floor(Date.now() / 1000),
    },
    past24Hours,
    future24Hours,
  };
}
