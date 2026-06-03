# Bootstrap 5 – Complete Exercise Project

> A single-page reference website covering **all 19 Bootstrap 5 exercise sets** from the internship module.  
> Built with **HTML5 · Bootstrap 5.3.3 (CDN) · Bootstrap Icons 1.11.3 · Vanilla JS**.

---

## 📁 Folder Structure

```
bootstrap5-project/
├── index.html        ← Main HTML file (all 19 exercises)
├── style.css         ← Custom CSS (overrides + enhancements)
├── script.js         ← Lightweight JS (scroll highlighting, tooltips)
├── README.md         ← This file
└── assets/
    └── images/       ← Local images (if any; project uses CDN avatars)
```

---

## ✅ Exercises Covered

| # | Topic |
|---|-------|
| 1 | Bootstrap Setup (CDN + downloaded files) |
| 2 | Bootstrap Structure & Files |
| 3 | Responsive Grid Layout |
| 4 | Column Layouts (sidebar + four-column) |
| 5 | Alignment & Reordering |
| 6 | Flexbox Utilities |
| 7 | Typography |
| 8 | Forms (registration + floating login) |
| 9 | Buttons (all variants + groups + toggles) |
| 10 | Navbars & Navigation (tabs + pills) |
| 11 | Cards & Media Objects |
| 12 | Spacing Utilities + Pricing Section |
| 13 | Colors & Backgrounds (dashboard + gradients) |
| 14 | Display & Visibility |
| 15 | Borders, Shadows & Rounded Corners |
| 16 | Positioning (fixed footer + badge overlay) |
| 17 | Bootstrap Icons |
| 18 | JS Plugins (modal + accordion) |
| 19 | Sass Customisation (explained with code) |

---

## 🚀 How to Run Locally

### Option A — Open directly in browser (easiest)
```bash
# Just double-click index.html, or:
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux
```

### Option B — Use VS Code Live Server (recommended)
1. Install the **Live Server** extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. Browser opens at `http://127.0.0.1:5500/`.

### Option C — Python simple server
```bash
# Python 3
python -m http.server 8080
# Then visit: http://localhost:8080
```

---

## 📤 How to Upload to GitHub

```bash
# 1. Initialise a git repository
git init

# 2. Stage all files
git add .

# 3. Make the first commit
git commit -m "Initial commit: Bootstrap 5 complete exercise project"

# 4. Create a new repo on github.com (no README, no .gitignore)
#    Copy the remote URL, then:
git remote add origin https://github.com/YOUR_USERNAME/bootstrap5-exercises.git

# 5. Push
git branch -M main
git push -u origin main
```

---

## 🌐 Deployment

### Option A — GitHub Pages (free, zero setup)
1. Push code to GitHub (steps above).
2. Go to repo **Settings → Pages**.
3. Under *Source* choose **Deploy from a branch** → `main` → `/ (root)`.
4. Click **Save**. Your site will be live at:  
   `https://YOUR_USERNAME.github.io/bootstrap5-exercises/`

### Option B — Netlify (free, drag-and-drop)
1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**.
2. Drag and drop the entire **bootstrap5-project/** folder into the upload box.
3. Netlify provides an instant live URL like `https://random-name.netlify.app`.
4. (Optional) Connect your GitHub repo for auto-deploy on every push.

### Option C — Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --dir . --prod
```

---

## 🔧 Sass Customisation Setup (Exercise 19)

```bash
# In your project root:
npm init -y
npm install bootstrap@5.3.3
npm install --save-dev sass

# Create scss/custom.scss with your overrides (see Exercise 19 section in index.html)
# Then compile:
npx sass scss/custom.scss css/custom.css --watch
```

---

## 📚 Resources

| Resource | Link |
|---|---|
| Bootstrap 5 Docs | https://getbootstrap.com/docs/5.3/ |
| Bootstrap Icons | https://icons.getbootstrap.com/ |
| Bootstrap CDN | https://www.jsdelivr.com/package/npm/bootstrap |
| Sass Docs | https://sass-lang.com/documentation/ |
| MDN Flexbox | https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout |

---

## 📝 Notes

- All Bootstrap JS functionality (modals, accordion, tabs, pills, navbar toggle) is
  powered by `bootstrap.bundle.min.js` — no separate Popper.js is needed.
- Images use the [UI Avatars](https://ui-avatars.com) API (free, no key required).
- The project is 100% CDN-based — no `npm install` is required to run it.

---

*© 2025 – Bootstrap 5 Internship Exercise Submission*
