# Savvio website

Marketing site for **Savvio — Find the Best Price**.

Live site: [https://savvio.binarywiz.com](https://savvio.binarywiz.com)

The Expo mobile app lives in the separate `savvio` repo. This repo is only the public website.
 
## Pages

| Path | File |
| --- | --- |
| `/` | Landing page |
| `/privacy` | Privacy Policy and account deletion |
| `/terms` | Terms of Service |
| `/robots.txt` | Crawler rules |
| `/sitemap.xml` | Sitemap |
| `/llms.txt` | Short product facts for AI crawlers |

Old static URLs redirect permanently:

- `/index.html` → `/`
- `/privacy.html` → `/privacy`
- `/terms.html` → `/terms`

Account deletion instructions are on the privacy page at `/privacy#account-deletion`.

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- shadcn/ui

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

If port 3000 is already in use:

```bash
npm run dev -- --port 3001
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

Production preview:

```bash
npm run build
npm run start -- --port 3001 --hostname 127.0.0.1
```

## Project layout

```text
src/app/                 Pages, metadata, robots, sitemap, icons
src/components/          Header, footer, legal layout, JSON-LD
src/components/ui/       shadcn components
src/lib/site.ts          Site copy, store URLs, FAQ, screenshots
src/lib/seo.ts           Structured data
public/                  Static assets, screenshots, llms.txt
```

Shared product facts such as FAQ answers, store links, and screenshot lists live in `src/lib/site.ts`.

## Deploy (Vercel)

1. Import this repo in Vercel
2. Framework Preset: **Next.js**
3. Root Directory: `.`
4. Build Command: `npm run build`
5. Output: Next.js default
6. Attach the domain `savvio.binarywiz.com`

This project does not need environment variables for the public pages.

## After deploy

1. Open `/`, `/privacy`, and `/terms`
2. Confirm `/privacy.html` and `/terms.html` redirect
3. Confirm `/robots.txt`, `/sitemap.xml`, and `/llms.txt`
4. If store listing URLs still point at the old HTML pages, update them to:
   - `https://savvio.binarywiz.com/privacy`
   - `https://savvio.binarywiz.com/terms`

## Support

`business@binarywiz.com`
