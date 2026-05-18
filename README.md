# UX Portfolio — Blueprint Theme

A single-page React portfolio for a graphic designer → web designer → UX designer.
Dark/light mode, animated blueprint dot-grid, collapsible side nav, instant SPA routing.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Vite** | Dev server + build |
| **React 18** | UI framework |
| **React Router v6** | Client-side routing (HashRouter) |
| **Tailwind CSS v3** | Utility-first styling |
| **Framer Motion** | Page transitions + micro-animations |
| **Lucide React** | Icon set |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

```bash
# Build for production
npm run build

# Preview the production build
npm run preview
```

---

## Project Structure

```
ux-portfolio/
├── index.html                  # Entry HTML
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx                # App bootstrap + HashRouter + ThemeProvider
    ├── App.jsx                 # Routes + AnimatePresence + layout shell
    ├── index.css               # Tailwind + CSS variables + global styles
    ├── context/
    │   └── ThemeContext.jsx    # Dark/light mode state + localStorage persistence
    ├── components/
    │   ├── SideNav.jsx         # Collapsible desktop nav + mobile drawer
    │   ├── ThemeToggle.jsx     # Animated toggle button
    │   ├── PageWrapper.jsx     # Framer Motion page transition wrapper
    │   └── BlueprintCard.jsx   # Reusable card with corner marks + hover glow
    └── pages/
        ├── Home.jsx            # About, timeline, skills
        ├── GraphicDesign.jsx   # Graphic design work
        ├── WebDesign.jsx       # Web design work
        ├── UXDev.jsx           # UX case studies + dev stack
        └── Contact.jsx         # Contact form + social links
```

---

## Customization Checklist

### Personal Info
- [ ] `src/pages/Home.jsx` — Replace **"Your Name"** and bio copy
- [ ] `src/pages/Contact.jsx` — Replace LinkedIn, GitHub, email links
- [ ] `src/pages/Contact.jsx` — Wire up the contact form (Formspree / Netlify Forms)
- [ ] `index.html` — Update the `<title>` and meta description

### Work / Projects
- [ ] `src/pages/GraphicDesign.jsx` — Swap `PROJECTS` array with real work
- [ ] `src/pages/WebDesign.jsx` — Swap `PROJECTS` array with real work
- [ ] `src/pages/UXDev.jsx` — Swap `CASE_STUDIES` array with real case studies

### Images
Replace the `[ PROJECT IMAGE ]` placeholder divs in each project card with:
```jsx
<img
  src="/images/my-project.jpg"
  alt="Project description"
  className="w-full h-40 object-cover rounded mb-3"
/>
```
Drop images in `public/images/`.

### Availability
- [ ] `src/pages/Contact.jsx` — Update the availability badge status

### Blueprint Coordinates (Footer)
- [ ] `src/components/SideNav.jsx` — Update the lat/lon if desired

---

## Theme System

CSS variables drive all colors. Both themes live in `src/index.css`:

```css
:root         { /* dark mode (default) */ }
.light        { /* light mode override */ }
```

Toggle is persisted to `localStorage` and respects `prefers-color-scheme` on first visit.

---

## Deployment

Works out of the box on **Netlify**, **Vercel**, or **GitHub Pages**.

For Netlify/Vercel: connect the repo → set build command to `npm run build` → publish dir `dist`.

For GitHub Pages with HashRouter: no `_redirects` needed — hash-based routing works natively.

---

## Adding a New Page

1. Create `src/pages/NewPage.jsx` using `<PageWrapper>` + `<BlueprintCard>`
2. Add a route in `src/App.jsx`
3. Add an entry to `NAV_ITEMS` in `src/components/SideNav.jsx`

---

*Built with React · Vite · Tailwind CSS · Framer Motion*
