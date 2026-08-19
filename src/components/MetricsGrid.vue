<template>
  <div class="metrics-grid" v-if="weather">
    <!-- Wind -->
    <div class="metric-card glass-panel">
      <div class="metric-header">
        <span class="metric-title">Wind Speed</span>
        <Wind :size="18" class="metric-icon" />
      </div>
      <div class="metric-value">{{ formatWindSpeed(weather.current.windspeed, unit) }}</div>
      <div class="metric-footer">
        <span class="sub-badge">Normal Breeze</span>
      </div>
    </div>

    <!-- Rain Probability -->
    <div class="metric-card glass-panel">
      <div class="metric-header">
        <span class="metric-title">Rain Probability</span>
        <CloudRain :size="18" class="metric-icon" />
      </div>
      <div class="metric-value">{{ formatRainProb(weather.current.precipprob) }}</div>
      <div class="progress-track">
        <div
          class="progress-fill"
          :style="{ width: `${Math.min(100, Math.max(5, weather.current.precipprob || 0))}%` }"
        ></div>
      </div>
    </div>

    <!-- Humidity -->
    <div class="metric-card glass-panel">
      <div class="metric-header">
        <span class="metric-title">Humidity</span>
        <Droplets :size="18" class="metric-icon" />
      </div>
      <div class="metric-value">{{ weather.current.humidity ?? '--' }}%</div>
      <div class="metric-footer">
        <span class="sub-badge">{{ getHumidityStatus(weather.current.humidity) }}</span>
      </div>
    </div>

    <!-- UV Index -->
    <div class="metric-card glass-panel">
      <div class="metric-header">
        <span class="metric-title">UV Index</span>
        <Sun :size="18" class="metric-icon" />
      </div>
      <div class="metric-value">{{ weather.current.uvindex ?? 0 }}</div>
      <div class="metric-footer">
        <span class="sub-badge">{{ getUVStatus(weather.current.uvindex) }}</span>
      </div>
    </div>

    <!-- Air Pressure -->
    <div class="metric-card glass-panel">
      <div class="metric-header">
        <span class="metric-title">Pressure</span>
        <Gauge :size="18" class="metric-icon" />
      </div>
      <div class="metric-value">{{ weather.current.pressure ?? 1013 }} <span class="unit-text">hPa</span></div>
      <div class="metric-footer">
        <span class="sub-badge">Atmospheric</span>
      </div>
    </div>

    <!-- Visibility -->
    <div class="metric-card glass-panel">
      <div class="metric-header">
        <span class="metric-title">Visibility</span>
        <Eye :size="18" class="metric-icon" />
      </div>
      <div class="metric-value">{{ weather.current.visibility ?? 10 }} <span class="unit-text">km</span></div>
      <div class="metric-footer">
        <span class="sub-badge">Clear Horizon</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Wind, CloudRain, Droplets, Sun, Gauge, Eye } from 'lucide-vue-next';
import { formatWindSpeed, formatRainProb } from '../utils/formatters.js';

defineProps({
  weather: {
    type: Object,
    required: true,
  },
  unit: {
    type: String,
    default: 'C',
  },
});

const getHumidityStatus = (humidity) => {
  if (humidity === null || humidity === undefined) return 'Normal';
  if (humidity < 40) return 'Dry';
  if (humidity <= 70) return 'Comfortable';
  return 'Humid';
};

const getUVStatus = (uv) => {
  if (!uv || uv < 3) return 'Low';
  if (uv < 6) return 'Moderate';
  if (uv < 8) return 'High';
  return 'Very High';
};
</script>

<style scoped>
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
  width: 100%;
}

.metric-card {
  padding: 1.25rem 1.4rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
}

.metric-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.metric-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.metric-icon {
  color: var(--text-accent);
}

.metric-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.unit-text {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.progress-track {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-pill);
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #38bdf8 0%, #60a5fa 100%);
  border-radius: var(--radius-pill);
  transition: width 0.5s ease-out;
}

.sub-badge {
  font-size: 0.75rem;
  color: var(--text-secondary);
  font-weight: 500;
}
</style>
