/**
 * Temperature conversion utilities
 */
export function celsiusToFahrenheit(celsius) {
  return Math.round((celsius * 9) / 5 + 32);
}

export function fahrenheitToCelsius(fahrenheit) {
  return Math.round(((fahrenheit - 32) * 5) / 9);
}

export function formatTemp(celsius, unit = 'C') {
  if (celsius === null || celsius === undefined || isNaN(celsius)) {
    return '--°';
  }
  const temp = unit === 'F' ? celsiusToFahrenheit(celsius) : Math.round(celsius);
  return `${temp}°`;
}

// Alias for safety
export const formattedTemp = formatTemp;

/**
 * Time and Date formatting utilities
 */
export function formatHour(timeStr) {
  if (!timeStr) return '';
  // Handles "14:00:00" or "14:00"
  const parts = timeStr.split(':');
  let hour = parseInt(parts[0], 10);
  if (isNaN(hour)) return timeStr;

  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour ? hour : 12; // 0 should be 12
  return `${hour} ${ampm}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = new Date(dateStr + 'T00:00:00');
  if (isNaN(date.getTime())) return dateStr;
  
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Metric formatters
 */
export function formatWindSpeed(speedKmh, unit = 'C') {
  if (speedKmh === null || speedKmh === undefined || isNaN(speedKmh)) {
    return '--';
  }
  if (unit === 'F') {
    // 1 km/h = 0.621371 mph
    const mph = (speedKmh * 0.621371).toFixed(1);
    return `${mph} mph`;
  }
  return `${Number(speedKmh).toFixed(1)} km/h`;
}

export function formatRainProb(prob) {
  if (prob === null || prob === undefined || isNaN(prob)) {
    return '0%';
  }
  return `${Math.round(prob)}%`;
}
