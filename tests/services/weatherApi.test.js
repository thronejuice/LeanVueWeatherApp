import { describe, it, expect } from 'vitest';
import { generateMockWeather } from '../../src/services/mockWeatherData.js';
import { processTimelineData } from '../../src/services/weatherApi.js';

describe('mockWeatherData.js', () => {
  it('generates mock weather for Bangkok with past and future 24h lists', () => {
    const data = generateMockWeather('Bangkok');
    expect(data.isMock).toBe(true);
    expect(data.resolvedAddress).toContain('Bangkok');
    expect(data.current).toBeDefined();
    expect(data.current.temp).toBeGreaterThan(0);
    expect(data.past24Hours.length).toBe(24);
    expect(data.future24Hours.length).toBe(24);
  });

  it('generates mock weather for unknown city smoothly', () => {
    const data = generateMockWeather('Sydney');
    expect(data.isMock).toBe(true);
    expect(data.resolvedAddress).toContain('Sydney');
    expect(data.past24Hours.length).toBe(24);
    expect(data.future24Hours.length).toBe(24);
  });
});

describe('weatherApi.js processTimelineData', () => {
  it('correctly processes timeline payload and separates past and future hours', () => {
    const mockApiPayload = {
      address: 'Test City',
      resolvedAddress: 'Test City, Country',
      timezone: 'UTC',
      currentConditions: {
        temp: 28,
        conditions: 'Sunny',
        icon: 'clear-day',
        datetime: '12:00:00',
        datetimeEpoch: 1700000000,
        humidity: 60,
        windspeed: 10,
        precipprob: 0,
      },
      days: [
        {
          datetime: '2026-08-18',
          hours: Array.from({ length: 24 }, (_, i) => ({
            datetime: `${String(i).padStart(2, '0')}:00:00`,
            datetimeEpoch: 1700000000 - (24 - i) * 3600,
            temp: 20 + i * 0.2,
            conditions: 'Clear',
            icon: 'clear-day',
          })),
        },
        {
          datetime: '2026-08-19',
          hours: Array.from({ length: 24 }, (_, i) => ({
            datetime: `${String(i).padStart(2, '0')}:00:00`,
            datetimeEpoch: 1700000000 + i * 3600,
            temp: 25 + i * 0.1,
            conditions: 'Clear',
            icon: 'clear-day',
          })),
        },
      ],
    };

    const processed = processTimelineData(mockApiPayload);
    expect(processed.isMock).toBe(false);
    expect(processed.resolvedAddress).toBe('Test City, Country');
    expect(processed.current.temp).toBe(28);
    expect(processed.past24Hours.length).toBeGreaterThan(0);
    expect(processed.future24Hours.length).toBeGreaterThan(0);
  });
});
