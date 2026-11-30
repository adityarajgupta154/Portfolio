<h1 align="center">About Aditya · 3D Personal Résumé</h1>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/code-MIT-blue.svg?style=flat" alt="License MIT"></a>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=white" alt="React 18">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/three.js-r169-000000?style=flat&logo=three.js&logoColor=white" alt="three.js r169">
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite 5">
</p>

<p align="center"><b>Scrolling is the camera move. Your résumé, living inside a 3D scene.</b></p>

<p align="center">
  <a href="#quick-start">Quick Start</a> |
  <a href="#make-it-yours">Make It Yours</a> |
  <a href="#swapping-the-character-model">Swap the Model</a> |
  <a href="#tutorials">Tutorials</a> |
  <a href="#deploy">Deploy</a>
</p>

A scroll-driven personal 3D résumé built on **React Three Fiber + TypeScript**: one fixed 3D background (a character model that reacts to scroll) plus scrollable HTML content in front (About → résumé → works). The camera path is the animation baked into the glb — the scrollbar just wipes through its timeline — with auto-focus depth-of-field and eye-follows-cursor layered on top. It's a pure front-end SPA: `npm run build` gives you a static `dist/` that runs anywhere.

> **Open-source terms (read this first)**
> The **code** is under the **MIT** license (see [`LICENSE`](LICENSE)) — you're welcome to study, reuse, and build on it.
> The **personal content and assets** are **not covered by MIT** — replace them with your own, see [`NOTICE`](NOTICE).

## Quick Start

### Running it locally

The whole front-end app lives under [`web/`](web). **Every code / asset path below is relative to `web/`** (e.g. `src/App.tsx` means `web/src/App.tsx`), and npm commands run inside `web/`.

```bash
cd web
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # bundle to dist/
npm run preview    # preview build output
```

## Structure

```
├── web/
│   ├── src/
│   │   ├── App.tsx          # Main layout, canvas, hero about, loading
│   │   ├── main.tsx         # Entry point
│   │   ├── scene/           # 3D Scene components (Three.js / R3F)
│   │   ├── ui/              # Overlay UI components (Resume, Works)
│   │   └── data/            # Data sources (works, resume points)
│   ├── public/              # Static models, textures, images
│   └── package.json
└── tutor/                   # Step-by-step guides and tutorials
```

## Tutorials

Step-by-step guides located under [`tutor/`](tutor):

| Tutorial | Description |
| --- | --- |
| [Deploy to GitHub Pages](tutor/deployment-tutorial/1-deploy-to-github-pages.md) | Publish for free on GitHub Pages |
| [Deploy to Cloudflare Pages](tutor/deployment-tutorial/2-deploy-to-cloudflare-pages.md) | Deploy to Cloudflare Pages with custom domain support |
| [Prep model in intro3d](tutor/intro3d-model-tutorial/intro3d-model-tutorial.md) | Arrange model and camera in the browser and export `me.glb` |
| [Eye-follows-cursor](tutor/eyeball-tutorial/eyeball-tutorial.md) | How the eyes track the mouse cursor |
| [AI sticker packs](tutor/sticker-tutorial/sticker-tutorial.md) | Generate transparent stickers |

## Deploy

```bash
cd web
npm run build    # -> dist/
```

Deploying is uploading `dist/` to any static host (GitHub Pages, Cloudflare Pages, Netlify, Vercel). The repo includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) for GitHub Actions deployment.

## Tech Stack

React 18 · TypeScript · @react-three/fiber · @react-three/drei · @react-three/postprocessing · three · framer-motion · zustand · Vite

## License

- **Code:** [MIT](LICENSE).
- **Personal content and assets:** See [`NOTICE`](NOTICE).
