# FLEETRO — Next.js

Production-ready Next.js (App Router) implementation of the Fleetro website.

## Quick start
```bash
npm install
npm run dev          # http://localhost:3000
```

## Deploy to Vercel
This Next.js app lives in the `nextjs-export/` subfolder of the project, so:

1. Push to GitHub.
2. Import the repo in Vercel.
3. **Set "Root Directory" to `nextjs-export`** (Project → Settings → General → Root
   Directory). Framework, build command, and output are auto-detected.
4. Deploy.

> If you instead push **only** the contents of `nextjs-export/` as the repo root,
> leave Root Directory at the default — the defaults just work.

All image paths are root-absolute (`/assets/...`) so they resolve correctly on
every route, including nested ones like `/about` and `/contact`.

## Structure
- `app/` — App Router pages (Home, About, Services, Payments, Contact)
- `components/` — Shared sections grouped by page
- `lib/` — Centralized COPY (i18n strings) + the language hook
- `public/assets/` — All images
- `app/globals.css` — Full Fleetro design system (CSS variables + section styles)

## Languages
The site supports EN/ES with a localStorage-backed store. Toggle via the EN/ES
button in the navbar or the Tweaks panel.

## Forms (GoHighLevel)
The Get Quote, Contact, and COI forms are the official GoHighLevel embedded
forms (`api.leadconnectorhq.com/widget/form/...`). GHL owns submission,
validation, contact creation, and automation. The resize script
(`link.msgsndr.com/js/form_embed.js`) is injected once per page (de-duplicated)
so each iframe auto-fits its content height — `scrolling="no"` + a single page
scroll prevents double scrollbars.

## Branding
- Header: official `FLEETRO INSURANCE` wordmark (`/assets/fleetro-logo.png`), navy
  art on the light header bar.
- Footer: official Fleetro lockup recolored for the dark navy footer
  (`/assets/fleetro-logo-footer.png`) — steel-navy shield + white truck/road and a
  white wordmark.

## Notes
- Tailwind is configured but the existing design system is pure CSS in
  `app/globals.css`. You can mix Tailwind utilities freely.
- The payments page is a front-end checkout mock; wire a real processor into
  `components/payments.jsx` when ready.
