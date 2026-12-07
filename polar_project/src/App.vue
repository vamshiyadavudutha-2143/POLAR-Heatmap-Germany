<script setup lang="ts">
import { reactive } from "vue";
import MapView from "./components/MapView.vue";
import SettingsPanel from "./components/SettingsPanel.vue";
import type { HeatmapSettings } from "./types";

// Keep one reactive settings object. The panel emits partial replacements;
// Object.assign updates the existing reactive object instead of reassigning a const.
const settings = reactive<HeatmapSettings>({
  enabled: true,
  dataset: "hospitals",
  lowThreshold: 2,
  highThreshold: 18,
  radius: 12,
  blur: 20,
});

function updateSettings(next: HeatmapSettings) {
  Object.assign(settings, next);
}
</script>

<template>
  <main class="app">
    <MapView :settings="settings" />
    <SettingsPanel :model-value="settings" @update:model-value="updateSettings" />
    <div class="map-label">GERMANY · FEATURE DENSITY DEMONSTRATION</div>
    <div class="attribution">© OpenStreetMap contributors</div>
  </main>
</template>
