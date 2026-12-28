# My Portfolio

I am Aditya More, a second-year Computer Engineering student at Amrutvahini College of Engineering (Autonomous) in Sangamner, Maharashtra. This is my personal portfolio, built as a static Next.js export and pushed to [adityaamore/portfolio](https://github.com/adityaamore/portfolio).

![Home at desktop width](docs/screenshots/home-desktop.png)

## Screenshots

| Home (mobile) | Projects |
| --- | --- |
| ![Home mobile](docs/screenshots/home-mobile.png) | ![Projects desktop](docs/screenshots/projects-desktop.png) |

| YatraSetu (desktop) | YatraSetu (mobile) |
| --- | --- |
| ![YatraSetu desktop](docs/screenshots/yatrasetu-desktop.png) | ![YatraSetu mobile](docs/screenshots/yatrasetu-mobile.png) |

| Timeline | Contact | Guestbook |
| --- | --- | --- |
| ![Timeline desktop](docs/screenshots/timeline-desktop.png) | ![Contact desktop](docs/screenshots/contact-desktop.png) | ![Guestbook desktop](docs/screenshots/guestbook-desktop.png) |

## Run locally

Needs Node.js 20.9+ and npm.

```bash
npm install
npm run check
npm start
```

The guestbook needs `DATABASE_URL` pointing at Postgres; without it the rest of the site still works. To delete a note, remove its row from the `guestbook` table.

`npm run check` runs TypeScript, ESLint, and the Next.js static export into `out/`. `npm start` serves `out/` at `http://127.0.0.1:4173/`. When `PORT` is set, the server listens on `0.0.0.0` (override with `HOST`). Override the port with `PORT=5000 npm start` (or `$env:PORT = '5000'; npm start` on PowerShell).

## Pages

| Route | What is here |
| --- | --- |
| `/` | Short intro, what I work on, Summer 2027 internship status, and links. |
| `/projects/` | YatraSetu summary, live demo, walkthrough video, and my stack. |
| `/projects/yatrasetu/` | Full write-up of how YatraSetu models delays, plans, and state. |
| `/timeline/` | HackCelestial 3.0 Finalist (`2026.09.27`), linking to the YatraSetu write-up. |
| `/contact/` | Availability, email, and LinkedIn. |
| `/guestbook/` | A public note box. Notes are stored in Postgres (`DATABASE_URL`) through `/api/guestbook`. |
| `/about/` | Longer bio, quick facts, and skills grouped by area. |

## Stack and design

- Next.js App Router (`output: 'export'`, `trailingSlash: true`) with React and TypeScript, served by a small Node server.
- Plain handcrafted CSS in `app/globals.css`, with no UI or animation libraries.
- Self-hosted Kyoto, Inter, and Iosevka WOFF2 fonts in `public/fonts/shud/` (12 files total, no external font CDN or analytics).
- Inspired by the minimal, type-led layout of `shud.in`: `#fcfcfc` paper, a `1px` vertical rule, a sticky right-aligned lowercase nav rail with my monochrome `AM` monogram, dot-leader rows, framed plates with flush captions below each image, and a slow blur-in reveal (`1.05s`) on route changes.

## Deploy

Set `NEXT_PUBLIC_SITE_URL` if you want canonical, Open Graph, and sitemap URLs pointed at your own domain:

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://your-domain.example'
npm run check
```

To publish on Vercel, import `adityaamore/portfolio` with the default Next.js preset.

## Files

```text
app/                Routes, metadata, global CSS, favicon, robots, sitemap
components/         SiteLogo, SiteNav, PageArticle, Guestbook, HeadingAnchor, StackList
lib/                content.ts and metadata.ts
public/fonts/shud/  12 self-hosted WOFF2 font subsets
public/projects/    5 YatraSetu screenshots (WebP)
public/og.png       1200 x 630 Open Graph card
docs/screenshots/   Fresh desktop and mobile captures plus manifest.json
scripts/            preview.mjs serves out/; guestbook.mjs is the notes API
```
