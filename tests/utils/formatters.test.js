import { describe, it, expect } from 'vitest';
import {
  formatTemp,
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  formatHour,
  formatDate,
  formatWindSpeed,
  formatRainProb,
} from '../../src/utils/formatters.js';
import { getWeatherTheme, mapIconToLucide } from '../../src/utils/weatherThemes.js';

describe('formatters.js', () => {
  it('converts celsius to fahrenheit correctly', () => {
    expect(celsiusToFahrenheit(0)).toBe(32);
    expect(celsiusToFahrenheit(100)).toBe(212);
    expect(celsiusToFahrenheit(25)).toBe(77);
  });

  it('converts fahrenheit to celsius correctly', () => {
    expect(fahrenheitToCelsius(32)).toBe(0);
    expect(fahrenheitToCelsius(212)).toBe(100);
    expect(fahrenheitToCelsius(77)).toBe(25);
  });

  it('formats temperature according to selected unit', () => {
    expect(formatTemp(25.4, 'C')).toBe('25°');
    expect(formatTemp(25, 'F')).toBe('77°');
    expect(formatTemp(null, 'C')).toBe('--°');
  });

  it('formats time string into human readable hour', () => {
    expect(formatHour('14:00:00')).toBe('2 PM');
    expect(formatHour('09:30:00')).toBe('9 AM');
    expect(formatHour('00:00:00')).toBe('12 AM');
    expect(formatHour('12:00:00')).toBe('12 PM');
  });

  it('formats date string into readable short date', () => {
    const formatted = formatDate('2026-08-19');
    expect(formatted).toContain('Aug 19');
  });

  it('formats wind speed and rain probability', () => {
    expect(formatWindSpeed(15.6, 'C')).toBe('15.6 km/h');
    expect(formatWindSpeed(15.6, 'F')).toBe('9.7 mph');
    expect(formatRainProb(45)).toBe('45%');
    expect(formatRainProb(null)).toBe('0%');
  });
});

describe('weatherThemes.js', () => {
  it('maps weather conditions to atmospheric themes', () => {
    expect(getWeatherTheme('clear-day')).toBe('theme-clear-day');
    expect(getWeatherTheme('clear-night')).toBe('theme-clear-night');
    expect(getWeatherTheme('rain')).toBe('theme-rain');
    expect(getWeatherTheme('thunder-rain')).toBe('theme-thunderstorm');
    expect(getWeatherTheme('snow')).toBe('theme-snow');
    expect(getWeatherTheme('cloudy')).toBe('theme-cloudy');
  });

  it('maps icon names to appropriate Lucide component names', () => {
    expect(mapIconToLucide('clear-day')).toBe('Sun');
    expect(mapIconToLucide('clear-night')).toBe('Moon');
    expect(mapIconToLucide('rain')).toBe('CloudRain');
    expect(mapIconToLucide('thunder-rain')).toBe('CloudLightning');
    expect(mapIconToLucide('snow')).toBe('CloudSnow');
    expect(mapIconToLucide('wind')).toBe('Wind');
  });
});
