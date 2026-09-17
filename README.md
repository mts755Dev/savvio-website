# Savvio website

Static marketing site for **https://savvio.app** — landing page, Privacy Policy, and Terms of Service.

## Pages

| Path | File |
|------|------|
| `/` | `index.html` |
| `/privacy` | `privacy.html` |
| `/terms` | `terms.html` |

App deep links (in the Savvio mobile app repo) point here:

- `https://savvio.app/privacy`
- `https://savvio.app/terms`

## Local preview

```bash
npx --yes serve .
```

Open the URL shown (usually `http://localhost:3000`).

## Deploy (Vercel)

1. Import this repo in Vercel
2. Root Directory: `.` (repo root)
3. Framework: Other (static)
4. Add domain `savvio.app`

`vercel.json` rewrites `/privacy` and `/terms` to the HTML files.

## After deploy

1. Visit `https://savvio.app`, `/privacy`, and `/terms`
2. Update App Store / Play listing URLs if needed
