# Aditya More Portfolio

A minimal typographic portfolio for Aditya More, a second-year Computer Engineering student at Amrutvahini College of Engineering (Autonomous) in Sangamner, Maharashtra.

Built as a static Next.js export (`output: 'export'`). Source code is on GitHub at [adityaamore/portfolio](https://github.com/adityaamore/portfolio), ready to deploy on Vercel.

![Home at desktop width](docs/screenshots/home-desktop.png)

## Run locally

Requires Node.js 20.9 or newer and npm.

```bash
npm install
npm run check
npm start
```

`npm run check` runs TypeScript (`tsc --noEmit`), ESLint, and the Next.js production build. Output goes to `out/`.

`npm start` launches `scripts/preview.mjs` and serves `out/` at `http://127.0.0.1:4173/`. To pick another port:

```powershell
$env:PORT = '5000'
npm start
```

```bash
PORT=5000 npm start
```

## Routes

| Route | Page | What is inside |
| --- | --- | --- |
| `/` | About | Short intro, focus areas, target internship window, and site links. |
| `/projects/` | Projects | YatraSetu summary, links to the demo and walkthrough, and skill groups. |
| `/projects/yatrasetu/` | YatraSetu | Case study covering the booking chain, delay math, three recovery plans, persistence, limits, and stack. |
| `/timeline/` | Timeline | HackCelestial 3.0 Finalist entry linking directly to the YatraSetu case study. |
| `/contact/` | Contact | Summer 2027 availability, bordered message draft form, email, and LinkedIn. |
| `/guestbook/` | Guestbook | Visitor note form and message list saved in browser `localStorage` (no backend yet). |
| `/about/` | About | Longer profile, quick facts, and skills grouped by area. |

Every route has its own title, description, canonical URL, Open Graph tags, and Twitter card metadata. The build also generates `404.html`, `robots.txt`, `sitemap.xml`, `icon.svg`, and `og.png`.

## Design notes

The layout follows a quiet, type-led grammar inspired by `shud.in`:

- Off-white `#fcfcfc` background, slate-grey ink scale, and one `1px` vertical hairline divider that flips horizontal below `420px`.
- Sticky right-aligned lowercase nav rail (`about`, `projects`, `timeline`, `contact`, `guestbook`) with a minimal monochrome `AM` monogram above it.
- Self-hosted fonts in `public/fonts/shud/` (12 WOFF2 files: Kyoto regular, italic, bold, and bold-italic in core and extended subsets; Inter core and extended; Iosevka core and extended). No external font CDN or analytics requests.
- Continuous opacity and blur page transitions (`0.32s` out, `0.56s` in) with a safety timeout so navigation never stalls on rapid clicks or browser Back/Forward.
- Dot-leader index rows, hover-revealed `#` section anchors, `.framed` screenshot plates, and right-margin sidenotes floating beside the reading column on wide screens (`>= 1220px`).

All styling is plain handcrafted CSS in `app/globals.css`, with no UI or animation libraries.

## About YatraSetu

YatraSetu is a travel disruption recovery prototype built with Team CodeHunters and a HackCelestial 3.0 Finalist. It models a Mumbai to Paris to Amsterdam trip with five connected bookings and lets you simulate a delay, inspect downstream misses, and compare three fixed recovery plans (Recommended, Lowest cost, Fastest). The engine runs client-side in deterministic TypeScript and saves state in `localStorage`. There is no backend, database, LLM, live airline API, booking flow, or payment integration.

## Configuration

Canonical, Open Graph, and sitemap URLs read `NEXT_PUBLIC_SITE_URL` at build time and default to `http://localhost:4173`. Set your real domain before building for production:

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://your-domain.example'
npm run check
```

To deploy on Vercel, import `adityaamore/portfolio` with the default Next.js preset (or serve `out/` on any static host with trailing slash support and custom `404.html`).

## Project layout

```text
app/                App Router routes, metadata, global CSS, sitemap, robots, favicon
components/         SiteLogo, SiteNav, PageTransition, PageArticle, TransitionLink, ContactForm, Guestbook, HeadingAnchor
lib/                Verified profile/project content and metadata helpers
public/fonts/shud/  Twelve self-hosted WOFF2 font files
public/projects/    Five WebP screenshots of the YatraSetu prototype
public/og.png       1200 x 630 social card
docs/screenshots/   Captured desktop and mobile screenshots
scripts/preview.mjs Dependency-free local static preview server
```

## Notes

- No third-party tracking, analytics, or external font requests.
- Guestbook entries live in browser `localStorage` until a backend is added.
- Verified external links only: email (`adityamore.cse@gmail.com`), LinkedIn, YatraSetu live demo, and the YouTube walkthrough video.
