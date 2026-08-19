<template>
  <div class="search-section">
    <form @submit.prevent="handleSubmit" class="search-form">
      <div class="glass-input-wrapper">
        <Search class="search-icon" :size="20" />
        <input
          v-model="inputQuery"
          type="text"
          class="glass-input"
          placeholder="Search city or location (e.g. Bangkok, Tokyo, London)..."
          :disabled="isLoading"
          aria-label="Location search"
        />
        
        <!-- Clear button -->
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

        <!-- Current Location Button -->
        <button
          type="button"
          class="icon-btn geo-btn"
          @click="$emit('geolocation')"
          :disabled="isLoading"
          title="Use current location"
          aria-label="Use current location"
        >
          <Navigation :size="18" />
        </button>
      </div>
    </form>

    <!-- Quick Presets -->
    <div class="presets-row">
      <span class="presets-label">Popular:</span>
      <button
        v-for="city in popularCities"
        :key="city"
        type="button"
        class="preset-chip"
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

.search-icon {
  position: absolute;
  left: 1.25rem;
  color: var(--text-muted);
  pointer-events: none;
}

.glass-input {
  padding-left: 3.2rem;
  padding-right: 5.5rem;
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
  right: 3.2rem;
}

.geo-btn {
  right: 0.9rem;
  color: var(--text-accent);
}

.geo-btn:hover:not(:disabled) {
  background: rgba(56, 189, 248, 0.2);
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
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: var(--text-secondary);
  font-family: var(--font-family);
  font-size: 0.8rem;
  font-weight: 500;
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: var(--transition-smooth);
}

.preset-chip:hover {
  background: rgba(255, 255, 255, 0.18);
  color: var(--text-primary);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}
</style>
