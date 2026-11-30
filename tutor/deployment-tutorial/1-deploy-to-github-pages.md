# Deployment Tutorial 1: Deploy to GitHub Pages (Free)

> Goal: Turn your 3D résumé into a live website, e.g. `https://your-username.github.io/sen-3d-resume/`.
> You only need a GitHub account, no terminal commands required.

---

## How It Works

- This repository includes an automatic deployment workflow: [`.github/workflows/deploy.yml`](../../.github/workflows/deploy.yml).
- Whenever you push code to GitHub, GitHub Actions builds and publishes your site automatically.
- All you need to do is:
  1. Have the repository in your GitHub account.
  2. Enable "GitHub Actions" as the Pages source in repository Settings.

---

## Prerequisites

1. A [GitHub](https://github.com) account.
2. The project is under your own GitHub account (Forked or pushed).
3. The default branch is `main`.

---

## Step 1: Enable GitHub Pages

1. Go to your repository on GitHub and click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment -> Source**, select **GitHub Actions**.

---

## Step 2: Trigger Deployment

1. Go to the **Actions** tab in your repository.
2. Click **Deploy to GitHub Pages** in the left workflow list.
3. Click **Run workflow ▸**, choose `main`, and click the green button.

Subsequent pushes to `main` will trigger deployment automatically.

---

## Step 3: Access Your Site

Once the Actions job completes with a green checkmark, your site URL will be displayed under **Settings -> Pages**:

```
https://<your-username>.github.io/<repo-name>/
```

