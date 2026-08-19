<template>
  <div class="skeleton-container">
    <!-- Hero Card Skeleton -->
    <div class="glass-panel skeleton-hero">
      <div class="hero-top">
        <div class="skeleton line-lg" style="width: 40%"></div>
        <div class="skeleton badge-pill" style="width: 100px"></div>
      </div>
      <div class="hero-mid">
        <div class="skeleton temp-box" style="width: 140px; height: 75px"></div>
        <div class="skeleton circle-box" style="width: 80px; height: 80px; border-radius: 50%"></div>
      </div>
      <div class="skeleton line-sm" style="width: 70%"></div>
    </div>

    <!-- Metrics Grid Skeleton -->
    <div class="skeleton-grid">
      <div v-for="i in 6" :key="i" class="glass-panel skeleton-metric">
        <div class="skeleton line-sm" style="width: 60%"></div>
        <div class="skeleton line-lg" style="width: 40%; height: 32px"></div>
        <div class="skeleton line-sm" style="width: 50%"></div>
      </div>
    </div>

    <!-- Hourly Carousel Skeleton -->
    <div class="glass-panel skeleton-carousel">
      <div class="skeleton line-md" style="width: 30%; height: 28px"></div>
      <div class="skeleton-cards-row">
        <div v-for="i in 8" :key="i" class="skeleton skeleton-hour-pill"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  width: 100%;
}

.skeleton-hero {
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hero-mid {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.line-sm {
  height: 14px;
}

.line-md {
  height: 20px;
}

.line-lg {
  height: 28px;
}

.badge-pill {
  height: 32px;
  border-radius: var(--radius-pill);
}

.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
}

.skeleton-metric {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  height: 120px;
}

.skeleton-carousel {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.skeleton-cards-row {
  display: flex;
  gap: 0.85rem;
  overflow: hidden;
}

.skeleton-hour-pill {
  flex: 0 0 110px;
  height: 150px;
  border-radius: var(--radius-md);
}
</style>
