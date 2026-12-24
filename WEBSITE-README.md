# UB CSC — University of Buea Cybersecurity Club

Official website for the **University of Buea Cybersecurity Club (UB CSC)** — a student-led
community for learning, practising and promoting cybersecurity at the University of Buea, Cameroon.

Built as a fast, dependency-free static site with plain HTML, pre-compiled **Tailwind CSS** and
vanilla JavaScript. No framework, no runtime dependencies, easy to host anywhere.

---

## Quick start

The published site lives in [`website/`](website). To preview it locally:

```bash
cd website
npx serve .              # or: python3 -m http.server 5173
```

Then open <http://localhost:5173>.

You can also open `website/index.html` directly in a browser.

---

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `website/index.html` | Club intro, highlights and join CTA |
| About | `website/about.html` | Mission, vision, values and structure |
| Activities & Events | `website/activities.html` | Workshops, CTFs, outreach, gallery |
| Learning & Research | `website/learning.html` | Tracks, resources and research projects |
| Leadership | `website/leadership.html` | Executive team and members |
| Membership | `website/membership.html` | Benefits and application |
| Partnerships | `website/partnerships.html` | Partner organisations |
| News | `website/news.html` | Announcements and opportunities |
| Contact | `website/contact.html` | Contact details and social cards |

All pages share the same header, footer and design tokens.

---

## Tech stack

- **HTML5** — semantic, accessible markup
- **Tailwind CSS 3.4** — compiled to `website/assets/css/style.css`
- **Vanilla JavaScript** — `website/assets/js/main.js` (mobile menu, dropdowns, scroll reveal,
  event tabs, gallery lightbox, client-side form validation)
- **Google Forms** — powers the live membership application

---

## Project structure

```
UB_Cyber_Club/
├── website/                     # the site (publish this folder)
│   ├── *.html                   # 9 pages
│   ├── assets/
│   │   ├── css/style.css        # compiled Tailwind output
│   │   ├── js/main.js
│   │   ├── icons/               # logo + favicons
│   │   └── img/                 # photography + partner logos
│   ├── src/input.css            # Tailwind source + components
│   ├── tailwind.config.js       # design tokens
│   ├── package.json
│   └── README.md                # detailed project notes
├── Figma About Us.png           # design source assets
├── Figma_Design1.jpg
├── Figma_Desing2.jpg
├── ANTIC.jpeg                   # partner logos (source)
├── AMERICAN CONNER.jpeg
├── NEXGEN GROUP.png
├── PARADIGM INITIATIVE.jpeg
└── UNIVERSITY OF BUEA.jpeg
```

---

## Editing styles

Tailwind is compiled — do **not** edit `website/assets/css/style.css` by hand.

```bash
cd website
npm install          # first time only
npm run dev          # watch mode, rebuilds on save
npm run build        # minified production build
```

- Design tokens (colours, fonts, shadows) → `website/tailwind.config.js`
- Reusable components (buttons, cards, nav) → `website/src/input.css`
- Page markup → `website/*.html`

---

## Deploy to GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/website`**, then **Save**.

The site will be published at:

```
https://glenfx.github.io/UB_CYBER_CLUB/
```

Because the site is fully static, any static host (Netlify, Cloudflare Pages, Vercel) works too —
just point it at the `website/` directory.

---

## Membership application

All join CTAs open the club's Google Form in a new tab:

<https://docs.google.com/forms/d/e/1FAIpQLSeuczPvdHlldVprGlb4Z7CRm8W9bGjDAuyyxZxdkqBIS28rwQ/viewform>

Before each intake, confirm the form is still published and accepting responses.

---

## Content status

Some copy is placeholder content pending executive review — event dates, statistics, executive
names and news stories. See [`website/README.md`](website/README.md#content-status--placeholders-to-replace-before-launch)
for the full checklist of items to confirm before launch.

Site email: **ub.cyberclub@gmail.com**

---

## Accessibility

Semantic landmarks, a skip link, visible focus states, keyboard-operable menus, ARIA-labelled
controls, and full respect for `prefers-reduced-motion`. Images are lazy-loaded except the hero.

---

## Credits

Maintained by the **University of Buea Cybersecurity Club** executive team.
Photography from club sessions at the University of Buea. Partner logos belong to their
respective organisations.
