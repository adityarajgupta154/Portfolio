---
title: LittleCam — AI Parking Enforcement Intelligence
year: 2026
role: Decision-Support AI / Data Engineering / Google Maps Layers
tags: [Flipkart Hackathon 2.0, Python ML Pipeline, Google Maps API, React 19]
link: https://github.com/adityarajgupta154/LittleCam
---

### LittleCam: Traffic Gridlock & Enforcement Decision Support

Developed for the **Bengaluru Traffic Police (Parking Enforcement Division)** for the **Flipkart × Gridlock Hackathon 2.0**, **LittleCam** converts over 115,000 raw violation records into automated patrol deployment plans and spatial intelligence.

[Explore GitHub Repository ↗](https://github.com/adityarajgupta154/LittleCam)

---

### High-Level Architecture

An offline Python ML pipeline processes historical violations into 11 pre-computed JSON datasets. A static React 19 SPA loads the data in parallel at startup, rendering rich GIS layers and analytics with zero backend runtime overhead.

---

### 6-Factor Hotspot Impact Score (0–100)

Every detected zone receives a score derived from six weighted dimensions:

1. **Violation Density (35 pts)**: Normalized log cluster volume.
2. **Landmark Proximity (20 pts)**: Proximity to hospitals, schools, and transit hubs.
3. **Peak-Hour Effect (15 pts)**: Concentration during morning and evening rush hours.
4. **Vehicle Severity (12 pts)**: Heavy vehicles, commercial trucks, and cars.
5. **Violation Severity (9 pts)**: Footpath obstruction, double parking, and main-road blockage.
6. **Historical Recurrence (9 pts)**: Consistency across multi-week historical observation.

---

### Features & Capabilities

- **Hotspot Detection**: Grid-binning identifying 941 active violation clusters across Bengaluru.
- **Patrol Route Optimization**: Greedy nearest-neighbor algorithm generating optimized patrol routes by police jurisdiction (Teams A, B, C).
- **Google Maps Intelligence**: HeatmapLayer, live traffic overlays, and AI risk prediction views.
- **Digital Twin Simulation**: Models before-and-after traffic congestion relief upon targeted enforcement.
