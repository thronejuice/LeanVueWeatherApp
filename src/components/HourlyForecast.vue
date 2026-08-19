<template>
  <div class="forecast-section glass-panel">
    <div class="forecast-header">
      <div class="tabs-group">
        <button
          type="button"
          class="tab-btn"
          :class="{ active: activeTab === 'future' }"
          @click="activeTab = 'future'"
        >
          <Clock :size="16" />
          <span>Next 24 Hours</span>
        </button>

        <button
          type="button"
          class="tab-btn"
          :class="{ active: activeTab === 'past' }"
          @click="activeTab = 'past'"
        >
          <History :size="16" />
          <span>Previous 24 Hours</span>
        </button>
      </div>

      <!-- Carousel Navigation Arrows -->
      <div class="scroll-arrows">
        <button
          type="button"
          class="arrow-btn"
          @click="scrollCarousel(-1)"
          title="Scroll Left"
          aria-label="Scroll left"
        >
          <ChevronLeft :size="18" />
        </button>
        <button
          type="button"
          class="arrow-btn"
          @click="scrollCarousel(1)"
          title="Scroll Right"
          aria-label="Scroll right"
        >
          <ChevronRight :size="18" />
        </button>
      </div>
    </div>

    <!-- Subtitle indicator -->
    <div class="period-info">
      <span v-if="activeTab === 'future'">
        Hourly forecast starting from current hour onwards
      </span>
      <span v-else>
        Historical weather conditions recorded over the past 24 hours
      </span>
    </div>

    <!-- Scrollable Carousel of Hourly Cards -->
    <div ref="carouselRef" class="hourly-carousel custom-scrollbar">
      <HourlyCard
        v-for="(hour, idx) in currentList"
        :key="hour.timestamp || idx"
        :hour="hour"
        :unit="unit"
        :show-date="true"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { Clock, History, ChevronLeft, ChevronRight } from 'lucide-vue-next';
import HourlyCard from './HourlyCard.vue';

const props = defineProps({
  pastHours: {
    type: Array,
    default: () => [],
  },
  futureHours: {
    type: Array,
    default: () => [],
  },
  unit: {
    type: String,
    default: 'C',
  },
});

const activeTab = ref('future'); // 'future' | 'past'
const carouselRef = ref(null);

const currentList = computed(() => {
  return activeTab.value === 'future' ? props.futureHours : props.pastHours;
});

const scrollCarousel = (direction) => {
  if (!carouselRef.value) return;
  const scrollAmount = 350 * direction;
  carouselRef.value.scrollBy({
    left: scrollAmount,
    behavior: 'smooth',
  });
};
</script>

<style scoped>
.forecast-section {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}

.forecast-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.tabs-group {
  display: flex;
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-pill);
  padding: 4px;
  gap: 4px;
}

.tab-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-family: var(--font-family);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.45rem 1rem;
  border-radius: var(--radius-pill);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  transition: var(--transition-smooth);
}

.tab-btn.active {
  background: rgba(255, 255, 255, 0.2);
  color: var(--text-primary);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.scroll-arrows {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.arrow-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid var(--glass-border);
  color: var(--text-secondary);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.arrow-btn:hover {
  background: rgba(255, 255, 255, 0.2);
  color: var(--text-primary);
}

.period-info {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-style: italic;
}

.hourly-carousel {
  display: flex;
  gap: 0.85rem;
  overflow-x: auto;
  padding: 0.5rem 0.25rem 1rem;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
}
</style>
