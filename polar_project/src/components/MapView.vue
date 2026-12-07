<script setup lang="ts">
import { onMounted, onBeforeUnmount, watch, ref } from "vue";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import { fromLonLat } from "ol/proj";
import { createGermanySource } from "../data/germany";
import { createHeatmap } from "../plugin/heatmap";
import type { HeatmapSettings } from "../types";

const props = defineProps<{ settings: HeatmapSettings }>();
const target = ref<HTMLDivElement | null>(null);
let map: Map | undefined;
let overlay: ReturnType<typeof createHeatmap> | undefined;
let activeDataset = props.settings.dataset;

function updateHeatmap() {
  if (!map) return;

  if (!props.settings.enabled) {
    if (overlay) overlay.setVisible(false);
    return;
  }

  if (!overlay) {
    overlay = createHeatmap(createGermanySource(props.settings.dataset), props.settings);
    map.addLayer(overlay);
    activeDataset = props.settings.dataset;
    return;
  }

  // Rebuild the feature source only when the selected demonstration layer changes.
  if (activeDataset !== props.settings.dataset) {
    overlay.setSource(createGermanySource(props.settings.dataset));
    activeDataset = props.settings.dataset;
  }

  // Apply visual controls directly to the existing OpenLayers heatmap layer.
  overlay.setRadius(props.settings.radius);
  overlay.setBlur(props.settings.blur);
  overlay.setVisible(true);
  overlay.changed();
}

onMounted(() => {
  map = new Map({
    target: target.value!,
    layers: [new TileLayer({ source: new OSM() })],
    view: new View({ center: fromLonLat([10.45, 51.16]), zoom: 6 }),
  });
  updateHeatmap();
});

// Watch every setting, including thresholds used by the heatmap weight callback.
watch(
  () => ({ ...props.settings }),
  () => updateHeatmap(),
  { deep: true },
);

onBeforeUnmount(() => {
  if (map && overlay) map.removeLayer(overlay);
  map?.setTarget(undefined);
  map = undefined;
  overlay = undefined;
});
</script>

<template>
  <div ref="target" class="map"></div>
</template>
