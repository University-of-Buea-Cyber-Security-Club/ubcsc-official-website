# UB CSC — Official Website

Website for the **University of Buea Cybersecurity Club (UB CSC)**.
Built with plain HTML, Tailwind CSS (compiled) and vanilla JavaScript — no framework,
no runtime dependencies, easy to host anywhere and easy to hand over.

---

## Preview locally

The site is plain static files. Two options:

**1. Open the file directly**

```
index.html
```

**2. Run a local server (recommended)**

```bash
npx serve .          # or:
python3 -m http.server 5173
```

Then visit <http://localhost:5173>.

---

## Editing styles

Tailwind is compiled to `assets/css/style.css` (do not edit that file by hand).

```bash
npm install          # first time only
npm run dev          # watch mode — rebuilds on save
npm run build        # minified production build
```

- Design tokens (colours, fonts, shadows) → `tailwind.config.js`
- Reusable components (buttons, cards, nav) → `src/input.css`
- Page markup → `*.html`

---

## Project structure

```
website/
├── index.html                  Home
├── about.html                  About Us
├── activities.html             Activities & Events
├── learning.html               Learning & Research
├── leadership.html             Leadership & Members
├── membership.html             Membership
├── partnerships.html           Partnerships
├── news.html                   News & Opportunities
├── contact.html                Contact
├── tailwind.config.js
├── src/input.css               Tailwind source + components
├── assets/
│   ├── css/style.css           compiled output
│   ├── js/main.js              nav, dropdowns, reveals, tabs, lightbox, forms
│   ├── icons/                  club logo + favicons
│   └── img/                    photography
└── package.json
```

All nine pages share the same header, footer and design tokens. Shared behaviour lives in
`assets/js/main.js`: mobile menu, nav dropdowns, scroll reveal, footer year, newsletter note,
event filter tabs, gallery lightbox and client-side form validation.

---

## Brand assets

| File | Use |
| --- | --- |
| `assets/icons/logo-master.png` | Original 1254px master (do not edit) |
| `assets/icons/logo.png` | 384px optimised mark — hero, CTA |
| `assets/icons/logo-sm.png` | 96px mark — header, footer, caption |
| `assets/icons/favicon-32.png` | Browser favicon |
| `assets/icons/apple-touch-icon.png` | iOS home-screen icon |

To regenerate the sized versions from a new master, resize with any image tool and keep the
transparent background. Display sizes: 40px in the header/footer, 248px in the hero.

---

## Content status — placeholders to replace before launch

Per the project brief, nothing unverified should be published. Current placeholders:

| Item | Where | Status |
| --- | --- | --- |
| Hero / section photography | `assets/img/*.jpg` | Club and placeholder photos — replace with approved, credited photography |
| Club stats (500+ members, 20+ events, 5 partners, 3+ years) | `index.html` stats bar | Members, events and years **unverified — confirm exact figures**; the 5 named partners are listed on the Partnerships page |
| Event names, dates, venues | Home + Activities | Sample data — replace with real calendar |
| Learning tracks, session rhythm, resources | `learning.html` | Indicative structure — confirm with the technical lead |
| Research project descriptions | `learning.html#research` | Illustrative — replace with real briefs as teams form |
| Executive names, photos, supervisor | `leadership.html` | **Not published — pending confirmation** |
| Past presidents archive | `leadership.html#past` | Incomplete — records being verified |
| Partner names and logos | `partnerships.html#partners` | **Published:** ANTIC, Nexgen Group, University of Buea, American Corner, Paradigm Initiative — confirm each organisation approved logo use |
| News stories and dates | `news.html` | Draft/sample content — publish after executive review |
| "Open" opportunities and deadlines | `news.html#opportunities` | Sample dates — confirm each intake |
| Social media links | Footer (`href="#"`) | Add official accounts |
| Email `ub.cyberclub@gmail.com` | Footer / Contact / forms | In use site-wide — confirm it is the official address |
| Membership application | `membership.html#apply` + every join CTA | **Live Google Form** — <https://docs.google.com/forms/d/e/1FAIpQLSeuczPvdHlldVprGlb4Z7CRm8W9bGjDAuyyxZxdkqBIS28rwQ/viewform> |
| Google Form availability | Same form URL | Confirm the form is published and still accepting responses before each intake. Copy the link from Forms via **Send → Link** (or Preview); **IDs are case-sensitive** — a single changed letter returns "Page introuvable" (404). No sign-in prompt means it is public. |
| Contact form | `contact.html#message` | **Prototype — validates in browser, no backend** |
| Privacy Policy / Terms | Footer (`href="#"`) | To be written before collecting data |
| Newsletter form | Footer | UI only — needs backend/API in Phase 2 |

---

## Accessibility & performance notes

- Semantic landmarks, skip link, visible focus states, keyboard-operable menus.
- Scroll-reveal animations only activate when JS is available (`html.js`),
  and are disabled entirely under `prefers-reduced-motion`.
- Images are lazy-loaded except the hero, which is prioritised.
- Colour contrast targets WCAG AA for body text.
- Event tabs support arrow-key navigation and expose `aria-selected`;
  the gallery lightbox closes on `Esc`, pages with arrow keys, and traps `Tab`
  focus while open, returning focus to the tile that opened it.
- Form errors set `aria-invalid` and reveal a message next to the field; the
  success/error note is a polite live region.
