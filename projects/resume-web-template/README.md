# Résumé Web Page Starter

A minimal, semantic, and responsive starter template for a résumé/CV web page.

## Quick start

- Open `index.html` in your browser and start editing.
- Replace placeholder text (name, contact links, experience) with your own content.

## Live preview options

- Python 3 (built-in):
  - PowerShell: `python -m http.server 5173`
  - Then visit http://localhost:5173
- PowerShell (no Python):
  - `Start-Process http://localhost:5173; while ($true) { Start-Sleep -Seconds 3600 }`
  - Or use any static file server you prefer.

## Customize

- Edit `styles.css` for colors and layout.
- Add/remove sections in `index.html` as needed.
- `script.js` contains an optional light/dark theme toggle and dynamic year.

## Deploy

- Host on GitHub Pages, Netlify, or any static host by serving these files as-is.

## Notes

If Git is installed, initialize the repo and make your first commit:

```powershell
cd C:\Users\codyr\projects\resume-web-template
git init -b main
git add .
git commit -m "chore: initial resume template"
```
