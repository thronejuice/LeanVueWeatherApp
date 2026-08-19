<template>
  <header class="navbar glass-panel">
    <div class="brand">
      <div class="logo-circle">
        <SunCloud class="brand-icon" :size="24" />
      </div>
      <div class="brand-text">
        <h1 class="brand-title">Atmosphere</h1>
        <span class="brand-subtitle">Real-time Weather & 24h Outlook</span>
      </div>
    </div>

    <div class="nav-actions">
      <!-- Demo Mode Badge -->
      <div v-if="isMock" class="demo-badge" title="Running in Demo Mode. Add VITE_WEATHER_API_KEY to .env.local for live data.">
        <Sparkles :size="14" />
        <span>Demo Data</span>
      </div>

      <!-- Unit Toggle (°C / °F) -->
      <div class="unit-toggle" role="group" aria-label="Temperature unit selector">
        <button
          type="button"
          class="unit-btn"
          :class="{ active: unit === 'C' }"
          @click="$emit('update:unit', 'C')"
          aria-label="Celsius"
        >
          °C
        </button>
        <button
          type="button"
          class="unit-btn"
          :class="{ active: unit === 'F' }"
          @click="$emit('update:unit', 'F')"
          aria-label="Fahrenheit"
        >
          °F
        </button>
      </div>

      <!-- Refresh Button -->
      <button
        type="button"
        class="glass-btn glass-btn-circle refresh-btn"
        :class="{ 'is-refreshing': isRefreshing }"
        :disabled="isLoading || isRefreshing"
        @click="$emit('refresh')"
        title="Refresh weather data"
        aria-label="Refresh weather data"
      >
        <RotateCw :size="18" :class="{ 'spin-anim': isRefreshing }" />
      </button>
    </div>
  </header>
</template>

<script setup>
import { SunMedium as SunCloud, RotateCw, Sparkles } from 'lucide-vue-next';

defineProps({
  unit: {
    type: String,
    default: 'C',
  },
  isRefreshing: {
    type: Boolean,
    default: false,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  isMock: {
    type: Boolean,
    default: false,
  },
});

defineEmits(['update:unit', 'refresh']);
</script>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.5rem;
  width: 100%;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.logo-circle {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(56, 189, 248, 0.3) 0%, rgba(251, 191, 36, 0.3) 100%);
  border: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #38bdf8;
  box-shadow: 0 4px 12px rgba(56, 189, 248, 0.2);
}

.brand-icon {
  color: #fef08a;
}

.brand-title {
  font-size: 1.25rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  background: linear-gradient(to right, #ffffff, #e0f2fe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.2;
}

.brand-subtitle {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 500;
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.demo-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: rgba(234, 179, 8, 0.15);
  border: 1px solid rgba(234, 179, 8, 0.35);
  color: #fef08a;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.3rem 0.65rem;
  border-radius: var(--radius-pill);
}

.unit-toggle {
  display: flex;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-pill);
  padding: 3px;
  gap: 2px;
}

.unit-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-family: var(--font-family);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: var(--transition-smooth);
}

.unit-btn.active {
  background: rgba(255, 255, 255, 0.25);
  color: var(--text-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.refresh-btn {
  cursor: pointer;
}

@media (max-width: 640px) {
  .navbar {
    padding: 0.75rem 1rem;
  }
  .brand-subtitle {
    display: none;
  }
}
</style>
