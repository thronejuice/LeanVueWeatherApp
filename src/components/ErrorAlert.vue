<template>
  <transition name="fade">
    <div v-if="message" class="error-alert glass-panel">
      <div class="alert-content">
        <AlertCircle class="alert-icon" :size="20" />
        <span class="alert-text">{{ message }}</span>
      </div>
      <button type="button" class="close-btn" @click="$emit('dismiss')" aria-label="Dismiss error">
        <X :size="16" />
      </button>
    </div>
  </transition>
</template>

<script setup>
import { AlertCircle, X } from 'lucide-vue-next';

defineProps({
  message: {
    type: String,
    default: null,
  },
});

defineEmits(['dismiss']);
</script>

<style scoped>
.error-alert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.25rem;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.35);
  border-radius: var(--radius-md);
  box-shadow: 0 4px 20px rgba(239, 68, 68, 0.2);
  width: 100%;
}

.alert-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.alert-icon {
  color: #f87171;
  flex-shrink: 0;
}

.alert-text {
  font-size: 0.9rem;
  font-weight: 500;
  color: #fecaca;
  line-height: 1.4;
}

.close-btn {
  background: transparent;
  border: none;
  color: #fecaca;
  cursor: pointer;
  padding: 0.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: var(--transition-smooth);
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
</style>
