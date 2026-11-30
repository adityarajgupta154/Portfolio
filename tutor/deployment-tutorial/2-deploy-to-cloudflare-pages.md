# Deployment Tutorial 2: Deploy to Cloudflare Pages (Free + Custom Domain Friendly)

> Goal: Deploy your 3D résumé to Cloudflare Pages with free hosting, global CDN, and easy custom domains.

---

## How It Works

- Cloudflare Pages connects to your GitHub repository and automatically builds and deploys on push.
- Key configuration: The front-end code is in the `web/` subdirectory.

---

## Prerequisites

1. A [Cloudflare](https://dash.cloudflare.com) account.
2. The project under your GitHub account.

---

## Build Configuration

| Setting | Value | Note |
| --- | --- | --- |
| **Production branch** | `main` | Default branch |
| **Framework preset** | `Vite` | Or `None` |
| **Build command** | `npm run build` | Inside web/ directory |
| **Build output directory** | `dist` | Relative to web/ |
| **Root directory (Advanced)** | `web` | **Required: points to web/ directory** |

**Environment Variable:**
- Variable name: `NODE_VERSION`
- Value: `20`

Click **Save and Deploy**. Once the build finishes, your site is live at `https://<project-name>.pages.dev`.

