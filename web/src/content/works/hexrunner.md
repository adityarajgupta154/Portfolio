---
title: HexRunner — Territory Running Game & H3 Grid Engine
year: 2026
role: Full-Stack Game Architecture / Geospatial / Mobile & Web
tags: [H3 Hexagonal Grid, iQOO Hackathon 2026, Expo React Native, WebGL]
link: https://github.com/adityarajgupta154/HexRunner
---

### HexRunner: Run the Streets. Claim the Grid. Own Your City.

Built for the **iQOO Hackathon 2026**, **HexRunner** transforms outdoor running into a live multiplayer territory game. Every route crosses Uber H3 hexagonal cells, every valid run alters the map, and every neighbourhood becomes an arena.

[Explore GitHub Repository ↗](https://github.com/adityarajgupta154/HexRunner)

---

### Core Gameplay & Territory Loop

- **H3 Resolution-9 Grid**: Real movement maps directly into Uber H3 hexagons. Crossing an unowned cell claims it; crossing an opponent's cell initiates a takeover.
- **Server-Authoritative Competition**: Mobile client calculations are treated as previews. The Express API independently validates timestamps, GPS bounds, path continuity, and takeover limits to prevent spoofing.
- **Fitness-Aware Fairness**: An on-device 4 → 8 → 4 neural network classifies runners into dynamic fitness tiers (Beginner to Trained) to cap daily territory targets and prevent unfair exploitation.
- **Cold-Zone Exploration**: Algorithms reward runners exploring historically quieter zones using frozen city/day baselines.

---

### Engineering & Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Mobile App** | Expo 54, React Native 0.81, Expo Router, react-native-maps, h3-js |
| **Voice Engine** | `expo-speech` with authoritative event verification |
| **Backend API** | Express 5, TypeScript, Pino structured logger |
| **Database** | PostgreSQL, Drizzle ORM, durable transactional outbox |
| **Web Showcase** | React, Vite, Framer Motion, interactive WebGL globe |
| **Reliability** | Local storage buffering for seamless completed-run recovery during network drops |
