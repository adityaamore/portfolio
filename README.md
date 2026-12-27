# Aditya More — Portfolio

A small, typographic portfolio for **Aditya More**, a second-year Computer Engineering student at Amrutvahini College of Engineering (Autonomous), Sangamner, Maharashtra. The site is built around one verified project: **YatraSetu — TripRescue**, a rule-based travel disruption recovery prototype built with Team CodeHunters.

The site is a static Next.js export. **It has not been deployed or published.**

![Home at desktop width](docs/screenshots/home-desktop.png)

## Run locally

Requires Node.js 20.9+ and npm. Built and checked on Node 26.15.1 with npm 11.21.3.

```bash
npm install
npm run check
npm start
```

`npm run check` runs TypeScript (`tsc --noEmit`), ESLint, and the Next.js production build. The build writes the static site to `out/`.

`npm start` runs the dependency-free preview server in `scripts/preview.mjs`, which serves `out/` at **http://127.0.0.1:4173/** by default. To use another port:

```powershell
$env:PORT = '5000'
npm start
```

```bash
PORT=5000 npm start
```

The preview is a local-only helper: start it with `npm start` after a build. It is separate from the development tools used for QA and screenshots.

## Routes

| Route | Page | What it contains |
| --- | --- | --- |
| `/` | About / home | The heading “Aditya More”, the studies and YatraSetu introduction, and the paid Summer 2027 internship availability. |
| `/work/` | Projects | The YatraSetu — TripRescue summary, team role, prototype scope and links to the demo, walkthrough and case study. |
| `/work/yatrasetu/` | YatraSetu — TripRescue | The full case study: the trip chain, delay propagation, the three fixed recovery plans, applying a plan, honest scope and the stack. |
| `/credentials/` | Credentials | Eight listed credentials with dot leaders, followed by the four IICT AI Skills House Phase-1 titles as listed. |
| `/contact/` | Contact | Availability, email, LinkedIn and links to the YatraSetu prototype, walkthrough and case study. |
| `/about/` | About | A short introduction, an at-a-glance section, and four groups of skills and interests. |

The six content routes share the same navigation. An unmatched URL renders `out/404.html` and is served with HTTP 404 by the preview server. The build also emits `robots.txt`, `sitemap.xml`, `icon.svg` and `og.png`.

Every content route has its own title, description, canonical URL, Open Graph and Twitter metadata. The layout adds Person JSON-LD, a skip link, landmarks, one main heading per page and visible keyboard focus styles.

## Design direction

The brief was a close 1:1 translation of the quiet, type-led **shud.in** page grammar, populated only with Aditya More's verified content. The inspiration is layout and typography rather than copied material:

- An off-white page (`#fcfcfc`), left-aligned reading column and generous blank space.
- A right-aligned, lowercase **about / work / credentials / contact** navigation rail at desktop widths, collapsing to an inline top row below 420px. The rail is sticky from 420px upward.
- Kyoto italic for navigation and inline serif emphasis; Inter-like sans text for the body and headings; Iosevka monospace for code. Headings sit at 600 weight; body copy is light and restrained.
- Lowercase labels, italic accents, a single hairline rule, dot leaders on list entries and content-first links with understated hover states.
- A reading column of 672px with a 56px inset to the text at desktop widths; fluid 24px page padding on narrow screens. The document is one column with no horizontal overflow, including at 320px.
- No cards, dashboard chrome, stock photography or decorative illustrations. The five case-study plates are screenshots of the actual YatraSetu prototype.

This is an independent portfolio and is not affiliated with or endorsed by shud.in or Shu. No Shu name, prose, links, logo or assets appear in the rendered site; this internal README records the inspiration. The build aims for the same visual grammar, not a literal pixel-for-pixel claim.

Type is self-hosted and shipped: six WOFF2 files in `public/fonts/shud/` cover Kyoto regular and italic, Inter core and extended, and Iosevka core and extended. There are no third-party font, analytics or CDN requests.

## Content and accuracy

`lib/content.ts` is the single source of truth for the profile, availability, project facts, plates and credentials. The copy is deliberately limited to details that were confirmed before the build:

- **YatraSetu — TripRescue** is a team project by CodeHunters and was a **HackCelestial 3.0 Finalist** — a finalist, not a winner. Aditya's role is the core application prototype and hackathon build.
- The prototype models the default Mumbai → Paris → Amsterdam trip with five connected bookings and a simulated three-hour flight delay. It compares **three fixed demo plans**: Recommended, Lowest cost and Fastest. The engine is deterministic, client-side TypeScript. Despite the “AI” in the product title, there is no LLM, agent, machine learning model, backend, database, live API, payment, automated rebooking or external travel integration. Results are rule-based demo trade-offs, not measured impact predictions.
- The seven stack names shown are React 19, TypeScript, Vite, Tailwind CSS, Lucide React, clsx and tailwind-merge, with Google Antigravity and Vercel noted in the build notes.
- The eight credentials are listed as confirmed: HackCelestial Finalist; IICT AI Skills House Phase-1; TCS iON YUVA AI for All; NVIDIA Developer Program; GeeksforGeeks Campus Mantri Candidate; AICTE EduSkills Virtual Internships Cohorts 19 and 21; YuvaIntern Entrepreneurship Program Manager; Campus Ambassador for IMUNA and Saarang (IIT Madras).
- The IICT entry lists four titles — Google AI Essentials, Google Prompting Essentials, Introduction to Generative AI and Generative AI Leader. Listing them is **not** a claim that they were completed.
- Availability is stated as: “Open to paid Summer 2027 internships in SDE, backend and full-stack roles.”

No dates, prizes, repositories, résumé file, production domain or outcomes were invented. The only external destinations in the content are Aditya's LinkedIn profile, the YatraSetu live prototype and its YouTube walkthrough; contact also exposes a `mailto:` link.

## Configuration and build

Canonical, Open Graph and sitemap URLs use `NEXT_PUBLIC_SITE_URL` when it is set at build time. Without it they fall back to `http://localhost:4173`. No production domain has been invented or configured. Set the real origin and rebuild if the site is ever published:

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://your-real-origin.example'
npm run check
```

The local QA browser opens **http://127.0.0.1:4173/**, while the fallback metadata origin is **http://localhost:4173**. That difference is intentional so no unowned domain is baked into the build.

`next.config.ts` sets `output: 'export'`, `trailingSlash: true` and unoptimized images, so `out/` can be hosted on any static host that serves directory index files and a custom 404 page. The preview server in this repo is for local verification only. Publishing, DNS, hosting and the final production origin are external steps that have **not** been done.

## Verification

The latest local runs produced these results:

- **`npm run check` passes** — TypeScript, ESLint and `next build`. The export includes all six content routes plus the 404 page and generated icon, robots, sitemap and OG asset.
- **Layout and interaction QA:** 39 route/viewport states at widths from 320px to 1440px, with **0 failures**. It checks HTTP statuses, console/page errors, failed or bad requests, titles and metadata, canonical/OG/Twitter fields, JSON-LD, skip-link keyboard behavior, active navigation, hover, sticky behavior, links, local fonts, case-study image loading, client-side navigation and horizontal overflow. Mobile states were checked at 320, 375, 390 and 419–420px; desktop states up to 1440px. There were no unexpected `fetch`/XHR calls beyond Next.js navigation payloads.
- **Social card:** the local, self-contained OG render was checked for fonts, exact copy, typography, geometry, in-canvas bounds and PNG dimensions. `public/og.png` is **1200 × 630**, 78,889 bytes, and the exported `out/og.png` and HTTP preview copy match its SHA-256.
- **Final screenshots:** six real Chrome captures at 1440 × 900 or 390 × 844, recorded with their route, title, heading, active nav, font status and viewport state in [docs/screenshots/manifest.json](docs/screenshots/manifest.json). A programmatic pass confirms dimensions, hashes, zero horizontal overflow and loaded fonts; no claim of human visual inspection or literal pixel identity is made.

QA and capture scripts, logs and reference probes live in `.research/` and are ignored by git. They are working evidence, not part of the published site.

| Desktop home | Mobile home |
| --- | --- |
| ![Home at 1440×900](docs/screenshots/home-desktop.png) | ![Home at 390×844](docs/screenshots/home-mobile.png) |

Other captures: [Projects](docs/screenshots/work-desktop.png) · [YatraSetu case study, desktop](docs/screenshots/yatrasetu-desktop.png) · [YatraSetu case study, mobile](docs/screenshots/yatrasetu-mobile.png) · [Credentials](docs/screenshots/credentials-desktop.png).

## Project layout

```text
app/                     App Router routes, metadata, global CSS, JSON-LD, generated robots/sitemap/icon
components/SiteNav.tsx   Client navigation with route-aware active state
lib/content.ts           Single source of verified portfolio and YatraSetu content
lib/metadata.ts          Per-route title, description, canonical and social metadata
lib/route-geometry.ts    Geometry details for the project narrative
public/fonts/shud/       Six self-hosted WOFF2 font files
public/projects/         Five WebP plates captured from the YatraSetu prototype
public/og.png            Generated 1200 × 630 social card
docs/screenshots/        Final browser captures and manifest
scripts/preview.mjs      Dependency-free local preview server for out/
.research/               Ignored local QA, capture scripts and reports
```

After `npm run check`, upload only the contents of `out/`. Do not upload `.next/`, `node_modules/`, `.research/`, `.npm-cache/`, logs or environment files. The `.gitignore` already excludes those local artifacts.

**Deployment status: not deployed.**
