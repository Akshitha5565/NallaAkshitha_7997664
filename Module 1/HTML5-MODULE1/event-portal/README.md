# CityConnect — Community Event Portal

## Files
```
event-portal/
├── index.html   ← main page (all 10 exercises)
└── help.html    ← external help page (opens in new tab)
```

> No CSS or JS files needed — everything is inside index.html for simplicity.

## All 10 Exercises Covered

| # | Exercise | What's implemented |
|---|----------|--------------------|
| 1 | HTML5 Base Template | `<!DOCTYPE html>`, `lang="en"`, `charset`, section comments |
| 2 | Navigation & Linking | `<nav>`, `href="#events"`, section IDs, `help.html` new tab |
| 3 | Welcome Banner | `#welcomeBanner` blue bg, red inline `<span>`, `.highlight` class |
| 4 | Image Gallery | 2×3 `<table>`, real images from picsum.photos, `alt`, `title`, `caption` |
| 5 | Registration Form | `text`, `email`, `date`, `select`, `textarea`, `required`, `autofocus`, `<output>` |
| 6 | Event Handling | `onblur` phone, `onchange` fee, `onclick` submit, `ondblclick` enlarge, `onkeyup` char count |
| 7 | Video | Real MP4 from w3schools, `oncanplay`, `onbeforeunload` |
| 8 | Storage | `localStorage` save/load, `sessionStorage`, clear button |
| 9 | Geolocation | `getCurrentPosition`, error handling, high accuracy options |
| 10 | DevTools | `console.log` throughout — open F12 to see them |

## How to Run

1. Extract the zip
2. Open `index.html` in Chrome — everything works without a server
3. Press F12 to open DevTools and inspect / debug

## Push to Git

```bash
cd event-portal
git init
git add .
git commit -m "feat: community event portal all 10 exercises"
git remote add origin <your-repo-url>
git push -u origin main
```
