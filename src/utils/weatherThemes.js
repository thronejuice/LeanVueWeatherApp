/**
 * Mapping Visual Crossing icon codes to CSS theme class names
 */
export function getWeatherTheme(iconName = '') {
  const icon = (iconName || '').toLowerCase();

  if (icon.includes('thunder') || icon.includes('lightning')) {
    return 'theme-thunderstorm';
  }
  if (icon.includes('snow') || icon.includes('ice') || icon.includes('blizzard')) {
    return 'theme-snow';
  }
  if (icon.includes('rain') || icon.includes('drizzle') || icon.includes('shower')) {
    return 'theme-rain';
  }
  if (icon.includes('fog') || icon.includes('hail')) {
    return 'theme-fog';
  }
  if (icon.includes('wind')) {
    return 'theme-wind';
  }
  if (icon.includes('night') && icon.includes('clear')) {
    return 'theme-clear-night';
  }
  if (icon.includes('night')) {
    return 'theme-clear-night';
  }
  if (icon.includes('partly-cloudy') || icon.includes('cloudy')) {
    return 'theme-cloudy';
  }
  if (icon.includes('clear') || icon.includes('sun')) {
    return 'theme-clear-day';
  }

  return 'theme-clear-day';
}

/**
 * Mapping weather icon codes to Lucide icon component names
 */
export function mapIconToLucide(iconName = '') {
  const icon = (iconName || '').toLowerCase();

  if (icon.includes('thunder') || icon.includes('lightning')) {
    return 'CloudLightning';
  }
  if (icon.includes('snow') || icon.includes('ice') || icon.includes('blizzard')) {
    return 'CloudSnow';
  }
  if (icon.includes('rain') || icon.includes('drizzle') || icon.includes('shower')) {
    return 'CloudRain';
  }
  if (icon.includes('fog')) {
    return 'CloudFog';
  }
  if (icon.includes('wind')) {
    return 'Wind';
  }
  if (icon.includes('night') && (icon.includes('clear') || icon.includes('moon'))) {
    return 'Moon';
  }
  if (icon.includes('partly-cloudy-night')) {
    return 'CloudMoon';
  }
  if (icon.includes('partly-cloudy') || icon.includes('cloudy-day')) {
    return 'CloudSun';
  }
  if (icon.includes('cloud')) {
    return 'Cloud';
  }
  if (icon.includes('clear') || icon.includes('sun')) {
    return 'Sun';
  }

  return 'Sun';
}
