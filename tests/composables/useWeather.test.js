import { describe, it, expect } from 'vitest';
import { useWeather } from '../../src/composables/useWeather.js';

describe('useWeather integration', () => {
  it('searches for Bangkok and sets weatherData immediately', async () => {
    const { weatherData, searchLocation, isLoading } = useWeather();
    
    await searchLocation('Bangkok');
    
    expect(isLoading.value).toBe(false);
    expect(weatherData.value).toBeDefined();
    expect(weatherData.value.resolvedAddress).toContain('Bangkok');
    expect(weatherData.value.current.temp).toBe(32);
    expect(weatherData.value.past24Hours.length).toBe(24);
    expect(weatherData.value.future24Hours.length).toBe(24);
  });
});
