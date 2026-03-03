#PawMatch – Dog Playdate Platform

A fully frontend-based dog playdate matching platform. No backend, no database – everything runs in the browser using `localStorage`.

---

##Project Structure

```
pawmatch/
├── index.html          ← Main HTML page (entry point)
├── css/
│   └── style.css       ← All styles (variables, layout, components, animations)
├── js/
│   ├── data.js         ← localStorage read/write + seed data
│   ├── validation.js   ← Form field validation logic
│   ├── photo.js        ← Photo upload, preview, drag-and-drop
│   ├── render.js       ← DOM rendering (cards, grid, empty state)
│   ├── filters.js      ← Search & filter logic
│   ├── modals.js       ← Modal open/close + form population
│   ├── crud.js         ← Create, update, delete profiles
│   ├── ui.js           ← Toast notifications, helpers, keyboard shortcuts
│   └── main.js         ← App initialisation (runs on page load)
└── README.md
```

---

## How to Run in VS Code

### Option A – Open directly in browser (simplest)
1. Open the `pawmatch/` folder in VS Code
2. Right-click `index.html` → **Open with Live Server**
   - If you don't have Live Server: install the **Live Server** extension by Ritwick Dey
3. The app opens at `http://127.0.0.1:5500`
### Option B – Open HTML file directly
1. Navigate to the `pawmatch/` folder in your file explorer
2. Double-click `index.html` to open it in your default browser

> **Important:** Always open via a local server (Live Server) or directly from the file system. Do **not** drag individual files into the browser – the relative CSS/JS paths must resolve correctly.

---

## Features

| Feature | Details |
|---|---|
| Create profiles | Form with full validation + photo upload |
| Edit profiles | Pre-filled form, updates in place |
| Delete profiles | Confirm dialog before deletion |
| View details | Full modal with owner contact info |
| Search | Live search by dog name |
| Filters | Breed, size, gender, age range |
| Persistence | All data saved to `localStorage` |
| Duplicate check | Prevents same dog+owner being added twice |
| Responsive | Works on mobile, tablet, desktop |
| Drag & Drop | Drag photos onto the upload area |

---

## Recommended VS Code Extensions

- **Live Server** – one-click local server for HTML files
- **Prettier** – auto-format HTML/CSS/JS
- **ESLint** – catch JS errors early

---

## Notes

- Photos are stored as base64 strings in `localStorage`. Keep images under **5 MB** to avoid storage limits.
- The app ships with 6 seed profiles that load on first visit.
- To reset all data: open DevTools → Application → Local Storage → delete the `pawmatch_profiles_v2` key.
