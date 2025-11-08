# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project overview
A minimal, semantic, responsive résumé/CV web page served as static files. No build system, package manager, or tests are configured.

## Development commands
- Open directly (fastest): open `index.html` in a browser.
- Local server (recommended for consistent paths):
  - PowerShell with Python 3:
    - `python -m http.server 5173`
    - Visit http://localhost:5173
- There is no configured build, lint, or test tooling in this repo.

## Docker/Compose
- Build image: `docker build -t resume-web:latest .`
- Run locally: `docker run --rm -p 8080:80 resume-web:latest` then open http://localhost:8080
- With Compose (recommended for server):
  - Start: `docker compose up -d`
  - Logs: `docker compose logs -f`
  - Stop: `docker compose down`
- Deploy to another server via registry:
  - Tag: `docker tag resume-web:latest <registry>/<namespace>/resume-web:latest`
  - Push: `docker push <registry>/<namespace>/resume-web:latest`
  - On server: set `image: <registry>/<namespace>/resume-web:latest` in `docker-compose.yml`, then `docker compose pull && docker compose up -d`
- Note: Map a high host port (e.g., `8080:80`) to avoid binding to privileged ports (<1024) and to prevent conflicts with other services that may already use port 80.

## Architecture and key files
- Static, no framework. Everything is in three files at the repo root:
  - `index.html`: Page structure
    - Header: name, tagline, contact links, theme toggle button (`#themeToggle`).
    - Main: sections for Summary, Experience (each role is an `article`), Education and Skills presented in a simple CSS grid.
    - Footer: copyright year placeholder (`#year`).
  - `styles.css`: Styling and theming
    - Uses CSS custom properties for colors and a dark theme via `[data-theme="dark"]` on the root element.
    - Basic layout helpers: `.container`, `.grid`, `.role`, and site header/footer styling.
  - `script.js`: Progressive enhancement
    - IIFE that initializes the current year and a light/dark theme toggle stored in `localStorage` under the key `resume_theme`.
    - Toggles `data-theme="dark"` on `<html>` and maintains `aria-pressed` on the button for accessibility.

## Customization and deploy
- Edit `index.html` to change content and sections; keep semantic headings and landmarks.
- Tweak colors, spacing, and layout in `styles.css` (especially the `:root` and `[data-theme="dark"]` variables).
- Deploy by serving the files as-is on any static host (e.g., GitHub Pages, Netlify).
