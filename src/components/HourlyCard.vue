<template>
  <div class="hourly-card glass-panel-interactive">
    <div class="card-time">{{ formatHour(hour.datetime) }}</div>
    <div class="card-date" v-if="showDate">{{ formatDateShort(hour.date) }}</div>

    <component :is="weatherIconComponent" :size="32" class="hourly-icon" />

    <div class="card-temp">{{ formatTemp(hour.temp, unit) }}</div>

    <!-- Rain Probability Pill -->
    <div class="rain-pill" :class="{ 'has-rain': hour.precipprob > 20 }">
      <CloudRain :size="12" />
      <span>{{ formatRainProb(hour.precipprob) }}</span>
    </div>

    <div class="card-wind">
      <Wind :size="11" />
      <span>{{ formatWindSpeed(hour.windspeed, unit) }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import {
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
} from 'lucide-vue-next';
import { formatTemp, formatHour, formatWindSpeed, formatRainProb } from '../utils/formatters.js';
import { mapIconToLucide } from '../utils/weatherThemes.js';

const props = defineProps({
  hour: {
    type: Object,
    required: true,
  },
  unit: {
    type: String,
    default: 'C',
  },
  showDate: {
    type: Boolean,
    default: false,
  },
});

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
  const iconName = mapIconToLucide(props.hour.icon);
  return iconMap[iconName] || Sun;
});

const formatDateShort = (dateStr) => {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length >= 3) {
    return `${parts[1]}/${parts[2]}`;
  }
  return dateStr;
};
</script>

<style scoped>
.hourly-card {
  flex: 0 0 110px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  padding: 1.1rem 0.6rem;
  border-radius: var(--radius-md);
  text-align: center;
  scroll-snap-align: start;
}

.card-time {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-primary);
}

.card-date {
  font-size: 0.65rem;
  color: var(--text-muted);
  margin-top: -0.4rem;
}

.hourly-icon {
  color: #fef08a;
  filter: drop-shadow(0 2px 8px rgba(251, 191, 36, 0.25));
  margin: 0.2rem 0;
}

.card-temp {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.rain-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text-muted);
  background: rgba(255, 255, 255, 0.06);
  padding: 0.2rem 0.45rem;
  border-radius: var(--radius-pill);
}

.rain-pill.has-rain {
  color: #38bdf8;
  background: rgba(56, 189, 248, 0.18);
  border: 1px solid rgba(56, 189, 248, 0.3);
}

.card-wind {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.68rem;
  color: var(--text-muted);
}
</style>
