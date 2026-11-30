---
title: ExamGuard (testgaurd) — AI-Powered Proctored Exam Platform
year: 2026
role: Computer Vision / Gemini LLM Integration / Serverless Firestore
tags: [Face-api.js, Gemini 1.5 Flash, Cloud Firestore, PWA]
link: https://github.com/adityarajgupta154/testgaurd
---

### ExamGuard: AI-Powered Proctored Examination System

**ExamGuard** is a browser-based, high-integrity examination platform integrating client-side computer vision with **Google Gemini 1.5 Flash** for real-time proctoring and automated cheating analysis.

[Explore GitHub Repository ↗](https://github.com/adityarajgupta154/testgaurd)

---

### AI Proctoring & Face Verification Engine

- **Client-Side Face AI**: Powered by `@vladmandic/face-api` running locally via WebGL/WASM. Zero video stream latency and full data privacy.
- **Biometric Identity Verification**: 128-dimensional face embeddings compared via Euclidean distance against enrolled baseline (threshold: `0.55`).
- **Real-Time Violation Matrix**: Detects missing face, multiple faces in frame (`MULTIPLE_FACES`), identity mismatch (`IDENTITY_MISMATCH`), and tab switches.
- **Evidence Snapshots**: Automatic captures stored to Firebase Storage every 30 seconds and upon violation triggers.
- **3-Strike Termination**: Automated exam submission and termination after three recorded strikes.

---

### Gemini 1.5 Flash Violation Analysis

When an exam completes with infractions, the proctoring log is analyzed by **Google Gemini 1.5 Flash** acting as an AI Proctoring Analyst:
- Outputs a quantified **Cheating Probability %**.
- Generates a concise, context-aware narrative summary of candidate behavior for administrative review.

---

### Platform Highlights

- **Serverless Architecture**: Cloud Firestore with persistent offline caching, Firebase Auth, and Storage.
- **Dual Section Exams**: Section A (MCQs) and Section B (Typing Speed & Accuracy test with anti-paste security).
- **Automated Certification**: Instant dynamic PDF certificate generation with jsPDF.
- **PWA Ready**: Installable web application with service-worker offline caching.
