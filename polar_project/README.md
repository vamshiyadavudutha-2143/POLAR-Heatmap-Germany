# POLAR Heatmap – Germany demonstration

## Run on Windows
1. Extract this ZIP.
2. Open the extracted `polar-heatmap-germany` folder in VS Code (the folder containing `package.json`).
3. Open Terminal → New Terminal and run `dir`. Confirm `package.json` is listed.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the local URL printed by Vite, usually http://localhost:5173/.

To build: `npm run build`.

## Features
- Germany map centered on the country
- Switch between hospital, university and EV charging demonstration layers
- Blue = low intensity; yellow = medium; red = high
- Configurable low/high thresholds, radius, blur and enable/disable

## Data note
All facility points are synthetic illustrative data around German cities. They are not verified locations, official counts, or suitable for real-world decisions. Replace with a verified GeoJSON/WFS source for factual analysis.

## Assignment status
The standalone demonstration is runnable. `packages/plugin-heatmap/src/heatmapCore.ts` contains reusable heatmap logic. Native POLAR integration is not yet complete or verified; host-specific plugin registration, map access, layer lookup and settings UI must be adapted to the exact POLAR repository/version supplied by your instructor.

Official repository: https://github.com/Dataport/polar

## Fixes applied
- Fixed the parent/child settings update flow so settings changes update the existing reactive state safely.
- Kept a single OpenLayers heatmap layer and updated its visibility, source, radius and blur when controls change.
- Ensured threshold changes trigger a heatmap refresh through the reactive settings watcher.
- Prevented the low and high threshold sliders from crossing each other.

Note: This is the standalone Vue/OpenLayers demo. The README's existing note about native POLAR host integration still applies; this archive does not include the POLAR host repository/API needed to complete that separate integration.
