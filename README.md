# Developer Portfolio (Single-page)

This is a clean, minimal, responsive single-page developer portfolio built with HTML, CSS, and vanilla JavaScript.

Files
- `index.html` — main single-page markup (semantic sections, nav, and placeholders).
- `styles.css` — mobile-first styles, light/dark theme via CSS variables.
- `script.js` — theme toggle (persisted), mobile nav, active section highlighting, contact form handling.

How to run locally
1. Open the folder in your preferred editor.
2. Open `index.html` in a browser. Because this is static, no server is required. For a better experience, serve it with a simple static server:

Windows (PowerShell / cmd):

```powershell
# using Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Customizing content
- Replace placeholder texts, links, and images in `index.html`.
- Update colors in `styles.css` by changing CSS variables at the top (`--accent`, `--bg`, etc.).

Notes
- The contact form is a frontend-only sample. Hook it to your backend or a form service (e.g., Formspree, Netlify Forms) to accept messages.
- The theme preference is stored in `localStorage` under key `theme`.

License
- Use freely and customize as you like.
