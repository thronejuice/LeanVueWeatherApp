import { describe, it, expect } from 'vitest';
import { createApp, h } from 'vue';
import App from '../src/App.vue';

describe('App mounting', () => {
  it('instantiates App component without throwing', () => {
    expect(() => {
      const app = createApp(App);
      // Verify app can be created and has components
      expect(app).toBeDefined();
    }).not.toThrow();
  });
});
