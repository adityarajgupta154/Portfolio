---
title: PU Transit — Campus Transit & Live Tracking Monorepo
year: 2026
role: Full-Stack Architecture / Realtime Geodata / Open Source
tags: [Transit & Mobility, Firebase RTDB, OpenRouteService, Monorepo]
link: https://github.com/adityarajgupta154/PU-Transit-Info
---

### PU Transit: Campus Transit & Live Fleet Intelligence

**PU Transit** is a production-grade monorepo delivering bus-route lookup, live bus tracking, and a transport-office management portal for **Parul University, Vadodara**.

[View GitHub Repository ↗](https://github.com/adityarajgupta154/PU-Transit-Info)

---

### Monorepo Architecture

Three specialized products unified under a single, strictly typed data contract:

| Product | Target Users | Architecture & Tech Stack |
| :--- | :--- | :--- |
| **Web App** | Students, Faculty, Drivers, Admins | React 19, Vite 7, Tailwind CSS 4, TanStack Query |
| **API Server** | Clients & Geo Gateway | Node.js 24, Express 5, firebase-admin, Zod, OpenAPI |
| **Native Driver App** | Fleet Drivers | Expo SDK 57, React Native, expo-location, expo-task-manager |

---

### Key Technical Highlights

- **"Live Means Live" Contract**: Bus markers appear exclusively for active trips with usable GPS. Position freshness (`freshUntil`, `offlineAfter`) is computed from server timestamps, preventing phone clock manipulation.
- **Unified Tracking State Machine**: Shared DOM-free state machine used across both web driver console and native mobile apps, enforcing single publisher ownership, strict sequence numbers, and offline retry logic.
- **Accurate Geospatial Routing**: OpenRouteService directions bounded to the Vadodara geographical box. Rendered with Leaflet and MapLibre GL with vector tiles and raster fallback.
- **Security & Privacy First**: Firebase RTDB security rules serve as the authoritative security boundary. Zero rider coordinates are ever uploaded or stored on servers.
- **Transport Office Command**: Fleet management, route builder with versioning, driver shift assignments, emergency handover, and append-only audit logging.
