# FORMA — Agency Website Scaffold

> **Wireframe-to-Live Demo** — This project demonstrates professional translation from wireframe concept to polished, production-ready website. It serves as a client-facing showcase of design-to-build capability.

---

## Overview

A clean, modern agency website built with semantic HTML, CSS, and vanilla JavaScript. No frameworks, no build tools, no dependencies — just well-structured code that is immediately portable to WordPress, Webflow, or any CMS.

**Brand:** FORMA Agency (fictional)
**Purpose:** Wireframe-to-live demonstration scaffold

---

## File Structure

```
02-agency-wireframe/
├── index.html        — Home page (hero, services preview, portfolio preview, testimonials)
├── services.html     — Services page (6 service cards, 3-tier pricing table)
├── work.html         — Portfolio page (masonry grid, category filter)
├── about.html        — About page (story, team, values)
├── contact.html      — Contact page (inquiry form with validation)
├── css/
│   └── styles.css    — Complete stylesheet (mobile-first, CSS custom properties)
├── js/
│   └── main.js       — Navigation, scroll animations, portfolio filter, form handling
└── README.md
```

---

## Color Palette

| Token              | Hex       | Usage                        |
|--------------------|-----------|------------------------------|
| `--color-navy`     | `#0F1B35` | Primary background, headings |
| `--color-white`    | `#FFFFFF` | Page background, text on dark |
| `--color-gray`     | `#F8F9FA` | Section backgrounds          |
| `--color-blue`     | `#0066FF` | Accent, CTAs, links          |

---

## Key Features

- **Mobile-first responsive** — grid system breaks from 1 → 2 → 3 columns
- **IntersectionObserver animations** — `data-animate` and `data-animate-stagger` attributes trigger CSS transitions on scroll; respects `prefers-reduced-motion`
- **Portfolio filter** — vanilla JS category filtering with staggered re-entrance animation
- **CSS-drawn icons** — no icon fonts or external SVGs; all service icons built with pure CSS
- **Contact form** — client-side validation, async simulation, success state
- **Active nav highlighting** — auto-detects current page from `window.location.pathname`
- **Accessible markup** — semantic HTML5, ARIA labels, keyboard-navigable hamburger menu

---

## Pages

| Page           | Sections                                                               |
|----------------|------------------------------------------------------------------------|
| `index.html`   | Hero · Services preview · Portfolio preview · Testimonials · CTA       |
| `services.html`| Page hero · 6 service cards · 3-tier pricing table · CTA              |
| `work.html`    | Page hero · Filter buttons · 6 masonry portfolio cards · CTA           |
| `about.html`   | Page hero · Company story · Values grid · Team (3) · CTA              |
| `contact.html` | Page hero · Contact info · Inquiry form · Process steps               |

---

## WordPress / Webflow Migration Notes

**WordPress:**
- Each HTML page maps 1:1 to a WordPress page template
- Nav and footer become `header.php` / `footer.php` partials
- `css/styles.css` drops into the theme's `style.css` (or enqueue via `wp_enqueue_style`)
- `js/main.js` enqueues via `wp_enqueue_script`
- Replace placeholder portfolio items with a Custom Post Type (`portfolio`)
- Contact form connects to Contact Form 7 or Gravity Forms; map field IDs to existing `name` attributes

**Webflow:**
- Import CSS variables into Webflow's global styles panel
- Recreate grid sections using Webflow's layout tools; class names match
- Portfolio filter can be replaced with Webflow's native CMS collection filtering
- Form connects to Webflow Forms or any third-party webhook (Zapier, Make)

---

## Customisation Quickstart

1. **Change brand name** — replace `FORMA` / `FOR<span>MA</span>` across all HTML files
2. **Change colors** — update CSS custom properties in `:root` inside `styles.css`
3. **Swap placeholder images** — replace `.card-placeholder` / `.portfolio-placeholder` divs with `<img>` tags
4. **Add real copy** — all placeholder text is clearly labelled and structured for easy replacement
5. **Connect the form** — swap the `setTimeout` in `main.js` with a real `fetch()` call to your endpoint

---

## Development

No build step required. Open any `.html` file directly in a browser, or serve locally:

```bash
# Python
python3 -m http.server 3000

# Node (npx)
npx serve .
```

---

*Scaffold created as a wireframe-to-live demonstration. All brand names, clients, and statistics are fictional.*
