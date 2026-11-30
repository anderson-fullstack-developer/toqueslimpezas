# Toque de Limpezas

One-page website for **Toque de Limpezas**, a cleaning services business in Portugal: services, gallery of real work, how it works and a quote request form. Built as a demo for the client's approval.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide icons · Netlify (hosting and Netlify Forms).

## Features

- Mobile-first layout, tested on iPhone (SE, 13, 15 Pro Max), Android (Galaxy S8/S9+, Pixel 7), iPad and desktop.
- WhatsApp buttons with a pre-filled message per service, plus a floating WhatsApp button.
- Quote request form with validation, sent through Netlify Forms (static copy in `public/__forms.html`).
- Gallery that shows each photo whole, a full-screen viewer (keyboard and swipe) and an interactive before/after slider.
- Responsive WebP images (640 / 1080 / 1600 px) so phones download only what they need.
- SEO basics: metadata, Open Graph image, sitemap and robots. While `demo` is on, the site shows a demo banner and is not indexed.
- Privacy policy page.

## Running locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # production build
```

All business data (name, slogan, WhatsApp, services, photos, demo flag) lives in `lib/business.ts`.

## Deploying

Import the repository in Netlify: `netlify.toml` already sets the build command and Node version. After the first deploy, enable **Forms → form detection** and deploy again. See `ENTREGA.md` (Portuguese) for the full checklist and the data still to confirm with the client.

## Author

**Anderson Neto**, Full-Stack Developer in Lisbon.
