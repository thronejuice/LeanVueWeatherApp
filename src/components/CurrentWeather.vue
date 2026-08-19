<template>
  <div class="current-card glass-panel" v-if="weather">
    <div class="card-glow"></div>

    <div class="header-row">
      <div class="location-info">
        <div class="location-header">
          <MapPin :size="18" class="pin-icon" />
          <h2 class="location-name">{{ weather.resolvedAddress }}</h2>
        </div>
        <p class="date-time">{{ formattedDateTime }}</p>
      </div>

      <div class="condition-badge glass-pill">
        <span>{{ weather.current.conditions }}</span>
      </div>
    </div>

    <div class="main-stats">
      <div class="temp-section">
        <div class="temp-display">
          <span class="temp-number">{{ formattedTemp(weather.current.temp, unit) }}</span>
        </div>
        <div class="feels-like">
          Feels like <strong>{{ formattedTemp(weather.current.feelslike, unit) }}</strong>
        </div>
      </div>

      <div class="icon-section">
        <component :is="weatherIconComponent" :size="92" class="weather-hero-icon" />
      </div>
    </div>

    <!-- Quick Micro Stats Bar -->
    <div class="quick-bar">
      <div class="quick-item">
        <Wind :size="16" class="quick-icon" />
        <span>{{ formatWindSpeed(weather.current.windspeed, unit) }}</span>
      </div>
      <div class="quick-divider"></div>
      <div class="quick-item">
        <CloudRain :size="16" class="quick-icon" />
        <span>Rain: {{ formatRainProb(weather.current.precipprob) }}</span>
      </div>
      <div class="quick-divider"></div>
      <div class="quick-item">
        <Droplets :size="16" class="quick-icon" />
        <span>Humidity: {{ weather.current.humidity }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import {
  MapPin,
  Wind,
  CloudRain,
  Droplets,
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudLightning,
  CloudSnow,
  CloudFog,
} from 'lucide-vue-next';
import { formatTemp, formatWindSpeed, formatRainProb } from '../utils/formatters.js';
import { mapIconToLucide } from '../utils/weatherThemes.js';

const props = defineProps({
  weather: {
    type: Object,
    required: true,
  },
  unit: {
    type: String,
    default: 'C',
  },
});

// Icon Component Mapping
const iconMap = {
  Sun,
  Moon,
  Cloud,
  CloudSun,
  CloudMoon,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudFog,
  Wind,
};

const weatherIconComponent = computed(() => {
  const iconName = mapIconToLucide(props.weather.current?.icon);
  return iconMap[iconName] || Sun;
});

const formattedDateTime = computed(() => {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
});
</script>

<style scoped>
.current-card {
  position: relative;
  overflow: hidden;
  padding: 2rem 2.2rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.card-glow {
  position: absolute;
  top: -80px;
  right: -80px;
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%);
  pointer-events: none;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
}

.location-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.pin-icon {
  color: var(--text-accent);
  flex-shrink: 0;
}

.location-name {
  font-size: 1.6rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  line-height: 1.2;
}

.date-time {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 0.25rem;
  padding-left: 1.6rem;
}

.condition-badge {
  color: var(--text-primary);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.main-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.temp-number {
  font-size: 4.8rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.04em;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0.7) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.feels-like {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin-top: 0.5rem;
}

.feels-like strong {
  color: var(--text-primary);
}

.weather-hero-icon {
  color: #fef08a;
  filter: drop-shadow(0 8px 24px rgba(251, 191, 36, 0.4));
  animation: float 8s ease-in-out infinite alternate;
}

.quick-bar {
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-md);
  padding: 0.75rem 1rem;
}

.quick-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
}

.quick-icon {
  color: var(--text-accent);
}

.quick-divider {
  width: 1px;
  height: 20px;
  background: rgba(255, 255, 255, 0.12);
}

@media (max-width: 640px) {
  .current-card {
    padding: 1.5rem;
  }
  .location-name {
    font-size: 1.3rem;
  }
  .temp-number {
    font-size: 3.6rem;
  }
  .weather-hero-icon {
    width: 64px;
    height: 64px;
  }
  .quick-bar {
    flex-direction: column;
    gap: 0.5rem;
    align-items: flex-start;
  }
  .quick-divider {
    display: none;
  }
}
</style>
