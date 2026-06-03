# Local Community Event Portal — CSS3 Exercises

## Folder Structure

```
community-portal/
│
├── index.html     ← Main page with all 11 CSS3 tasks
├── styles.css     ← External stylesheet (Task 1, 2, 3 ... 10)
├── help.html      ← Help page (opens in new tab from nav)
└── README.md      ← This file
```

---

## All 11 CSS3 Tasks Covered

| # | Task | What you will see |
|---|------|-------------------|
| 1 | Inline vs Internal vs External | Red heading (inline), body bg (internal style tag), styles.css (external) |
| 2 | CSS Syntax & Comments | Code block shown on page, every section in styles.css has `/* comments */` |
| 3 | Selectors | `*` reset, `h2` element, `#mainHeader` ID, `.eventCard` class, `h3,p` grouping |
| 4 | Colors & Backgrounds | HEX swatches, RGBA swatches, 2 gradient boxes, body texture with fallback |
| 5 | Typography | Poppins font, uppercase/italic/small examples, font-weight comparison |
| 6 | Links & Lists | hover/active/visited demo links, square bullets, no-bullet list |
| 7 | Table | Zebra stripes, border-collapse, centered headers and cells |
| 8 | Box Model | 3 border/padding/margin boxes, orange outline on focus, visibility:hidden vs display:none |
| 9 | Multi-Column | Newspaper bulletin with column-count:2, column-gap:30px, column-rule |
| 10 | Responsive | @media (max-width:768px), stacked nav, % widths, responsive boxes |
| 11 | DevTools | Step-by-step instructions in yellow tip boxes |

---

## How to Run with VS Code Live Server

### Step 1 — Install Live Server
1. Open VS Code
2. Press `Ctrl+Shift+X` to open Extensions
3. Search for **Live Server** by Ritwick Dey
4. Click **Install**

### Step 2 — Open the Project
1. Open VS Code
2. Click **File → Open Folder**
3. Select the `community-portal` folder

### Step 3 — Start Live Server
1. In VS Code, right-click on `index.html` in the file explorer
2. Click **"Open with Live Server"**
3. Your browser will open at:

```
http://127.0.0.1:5500/index.html
```

### Step 4 — Jump to Task 11
To open directly at Task 11, use this URL:

```
http://127.0.0.1:5500/index.html#task11
```

---

## How to Test with Chrome DevTools

| What to test | How |
|---|---|
| Open DevTools | Press `F12` |
| Inspect any element | Right-click on it → Inspect |
| Edit CSS live | F12 → Elements → Styles panel → click any value |
| Simulate mobile | F12 → click phone icon or press `Ctrl+Shift+M` |
| Check styles.css loaded | F12 → Network tab → press F5 → find styles.css → check Status 200 |
| Test responsive | Resize browser window or use device toolbar |

---

## Push to Git

```bash
cd community-portal
git init
git add .
git commit -m "feat: CSS3 all 11 tasks - community event portal"
git remote add origin <your-repo-url>
git push -u origin main
```
