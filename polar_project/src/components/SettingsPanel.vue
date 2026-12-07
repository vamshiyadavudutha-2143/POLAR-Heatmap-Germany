<script setup lang="ts">
import type {HeatmapSettings,DatasetId} from "../types";
const props=defineProps<{modelValue:HeatmapSettings}>();const emit=defineEmits<{ "update:modelValue":[value:HeatmapSettings] }>();
function set<K extends keyof HeatmapSettings>(key:K,value:HeatmapSettings[K]){emit("update:modelValue",{...props.modelValue,[key]:value});}
</script>
<template><aside class="panel">
 <div class="brand"><div class="mark">H</div><div><p class="eyebrow">GEOSPATIAL ANALYSIS</p><h1>Feature heatmap</h1></div><span class="status" :class="{off:!modelValue.enabled}">{{modelValue.enabled?"ON":"OFF"}}</span></div>
 <p class="intro">Explore feature concentration across Germany. Select a demonstration layer and adjust the density scale.</p>
 <label class="toggle"><span><b>Heatmap overlay</b><small>Show or hide the density layer</small></span><input type="checkbox" :checked="modelValue.enabled" @change="set('enabled',($event.target as HTMLInputElement).checked)"/></label>
 <label class="control"><b>Demonstration layer</b><select :value="modelValue.dataset" @change="set('dataset',($event.target as HTMLSelectElement).value as DatasetId)"><option value="hospitals">Hospital locations (synthetic)</option><option value="universities">University locations (synthetic)</option><option value="ev-charging">EV charging locations (synthetic)</option></select></label>
 <label class="control"><span>Low density threshold <b>{{modelValue.lowThreshold}}</b></span><input type="range" min="0" :max="Math.max(0, modelValue.highThreshold - 1)" :value="modelValue.lowThreshold" @input="set('lowThreshold',Number(($event.target as HTMLInputElement).value))"/></label>
 <label class="control"><span>High density threshold <b>{{modelValue.highThreshold}}</b></span><input type="range" :min="Math.min(30, modelValue.lowThreshold + 1)" max="30" :value="modelValue.highThreshold" @input="set('highThreshold',Number(($event.target as HTMLInputElement).value))"/><small>Below low = blue; above high = red.</small></label>
 <label class="control"><span>Heat radius <b>{{modelValue.radius}} px</b></span><input type="range" min="5" max="30" :value="modelValue.radius" @input="set('radius',Number(($event.target as HTMLInputElement).value))"/></label>
 <label class="control"><span>Blur <b>{{modelValue.blur}} px</b></span><input type="range" min="5" max="40" :value="modelValue.blur" @input="set('blur',Number(($event.target as HTMLInputElement).value))"/></label>
 <div class="legend"><b>Feature concentration</b><div class="gradient"></div><div class="labels"><span>Few · Blue</span><span>Moderate · Yellow</span><span>Many · Red</span></div></div>
 <p class="notice"><b>Demo data:</b> Synthetic example points around major German cities, not official facility records.</p>
</aside></template>
