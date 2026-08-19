<template>
  <div class="search-section">
    <form @submit.prevent="handleSubmit" class="search-form">
      <div class="search-input-group">
        <div class="glass-input-wrapper">
          <Search class="search-icon" :size="20" />
          <input
            v-model="inputQuery"
            type="text"
            class="glass-input"
            placeholder="Search city (e.g. Bangkok, Tokyo, London, Paris)..."
            :disabled="isLoading"
            aria-label="Location search input"
          />
          
          <!-- Clear input button -->
          <button
            v-if="inputQuery"
            type="button"
            class="icon-btn clear-btn"
            @click="clearInput"
            title="Clear search"
            aria-label="Clear search input"
          >
            <X :size="16" />
          </button>
        </div>

        <!-- Search Submit Action Button -->
        <button
          type="submit"
          class="glass-btn search-submit-btn"
          :disabled="isLoading || !inputQuery.trim()"
          title="Search weather"
          aria-label="Search weather"
        >
          <Search :size="16" />
          <span class="btn-text">Search</span>
        </button>

        <!-- Geolocation Button -->
        <button
          type="button"
          class="glass-btn glass-btn-circle geo-btn"
          @click="$emit('geolocation')"
          :disabled="isLoading"
          title="Use my current GPS location"
          aria-label="Use current location"
        >
          <Navigation :size="18" />
        </button>
      </div>
    </form>

    <!-- Quick Presets -->
    <div class="presets-row">
      <span class="presets-label">Popular Cities:</span>
      <button
        v-for="city in popularCities"
        :key="city"
        type="button"
        class="preset-chip"
        :class="{ active: currentCity?.toLowerCase().includes(city.toLowerCase()) }"
        @click="selectPreset(city)"
      >
        {{ city }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { Search, X, Navigation } from 'lucide-vue-next';

const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false,
  },
  currentCity: {
    type: String,
    default: 'Bangkok',
  },
});

const emit = defineEmits(['search', 'geolocation']);

const inputQuery = ref('');
const popularCities = ['Bangkok', 'Tokyo', 'London', 'New York', 'Sydney'];

const handleSubmit = () => {
  if (inputQuery.value.trim()) {
    emit('search', inputQuery.value.trim());
  }
};

const selectPreset = (city) => {
  inputQuery.value = city;
  emit('search', city);
};

const clearInput = () => {
  inputQuery.value = '';
};
</script>

<style scoped>
.search-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
}

.search-form {
  width: 100%;
}

.search-input-group {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
}

.glass-input-wrapper {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 1.2rem;
  color: var(--text-muted);
  pointer-events: none;
}

.glass-input {
  width: 100%;
  padding-left: 3.2rem;
  padding-right: 2.8rem;
}

.icon-btn {
  position: absolute;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0.4rem;
  border-radius: 50%;
  transition: var(--transition-smooth);
}

.icon-btn:hover:not(:disabled) {
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.15);
}

.clear-btn {
  right: 0.9rem;
}

.search-submit-btn {
  border-radius: var(--radius-pill);
  padding: 0.85rem 1.4rem;
  background: rgba(56, 189, 248, 0.25);
  border-color: rgba(56, 189, 248, 0.4);
  color: #ffffff;
  flex-shrink: 0;
}

.search-submit-btn:hover:not(:disabled) {
  background: rgba(56, 189, 248, 0.4);
  border-color: rgba(56, 189, 248, 0.7);
  box-shadow: 0 4px 16px rgba(56, 189, 248, 0.3);
}

.geo-btn {
  color: var(--text-accent);
  flex-shrink: 0;
  width: 48px;
  height: 48px;
}

.geo-btn:hover:not(:disabled) {
  background: rgba(56, 189, 248, 0.25);
  transform: rotate(45deg);
}

.presets-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding-left: 0.5rem;
}

.presets-label {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
}

.preset-chip {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: var(--text-secondary);
  font-family: var(--font-family);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.3rem 0.85rem;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: var(--transition-smooth);
}

.preset-chip:hover {
  background: rgba(255, 255, 255, 0.22);
  color: var(--text-primary);
  border-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
}

.preset-chip.active {
  background: rgba(56, 189, 248, 0.3);
  border-color: rgba(56, 189, 248, 0.6);
  color: #ffffff;
  box-shadow: 0 2px 10px rgba(56, 189, 248, 0.25);
}

@media (max-width: 640px) {
  .search-input-group {
    flex-wrap: wrap;
  }
  .btn-text {
    display: none;
  }
  .search-submit-btn {
    padding: 0.85rem;
    border-radius: 50%;
    width: 48px;
    height: 48px;
  }
}
</style>
