<template>
  <div class="app-container" :class="themeClass">
    <!-- Ambient Atmospheric Glow Orbs -->
    <div class="ambient-orb orb-1"></div>
    <div class="ambient-orb orb-2"></div>
    <div class="ambient-orb orb-3"></div>

    <main class="content-wrapper">
      <!-- Navbar -->
      <Navbar
        :unit="unit"
        :is-refreshing="isRefreshing"
        :is-loading="isLoading"
        :is-mock="weatherData?.isMock ?? false"
        @update:unit="toggleUnit"
        @refresh="refresh"
      />

      <!-- Search & Geolocation Bar -->
      <SearchBar
        :is-loading="isLoading"
        :current-city="currentQuery"
        @search="searchLocation"
        @geolocation="fetchCurrentLocation"
      />

      <!-- Error / Notice Alert -->
      <ErrorAlert
        :message="errorMessage"
        @dismiss="clearError"
      />

      <!-- Loading Skeleton State (Only when no weather data at all) -->
      <LoadingSkeleton v-if="isLoading && !weatherData" />

      <!-- Main Weather Dashboard Content -->
      <template v-if="weatherData">
        <!-- Hero Card -->
        <CurrentWeather
          :weather="weatherData"
          :unit="unit"
        />

        <!-- Secondary Metrics Grid (Wind, Rain, Humidity, UV, Pressure, Visibility) -->
        <MetricsGrid
          :weather="weatherData"
          :unit="unit"
        />

        <!-- 24-Hour Periods (Past 24h & Future 24h) -->
        <HourlyForecast
          :past-hours="weatherData.past24Hours"
          :future-hours="weatherData.future24Hours"
          :unit="unit"
        />
      </template>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useWeather } from './composables/useWeather.js';
import Navbar from './components/Navbar.vue';
import SearchBar from './components/SearchBar.vue';
import CurrentWeather from './components/CurrentWeather.vue';
import MetricsGrid from './components/MetricsGrid.vue';
import HourlyForecast from './components/HourlyForecast.vue';
import LoadingSkeleton from './components/LoadingSkeleton.vue';
import ErrorAlert from './components/ErrorAlert.vue';

const {
  weatherData,
  isLoading,
  isRefreshing,
  errorMessage,
  currentQuery,
  unit,
  themeClass,
  toggleUnit,
  searchLocation,
  refresh,
  fetchCurrentLocation,
  clearError,
} = useWeather();

onMounted(() => {
  // Load initial Bangkok weather immediately for instantaneous render
  searchLocation('Bangkok');
});
</script>

<style scoped>
/* Main responsive container layout */
</style>
