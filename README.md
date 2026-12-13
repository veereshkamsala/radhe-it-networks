# RADHE IT NETWORKS — Corporate Website

Multi-page dark enterprise corporate website for **RADHE IT NETWORKS**, built with Astro, TypeScript, Tailwind CSS, React (interactive islands), and Cloudflare Pages Functions.

## Technology Stack

- **Framework:** Astro 5 (`output: 'static'`)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + custom dark enterprise theme (`src/styles/theme.css`)
- **Interactive Islands:** React 19 (`ContactForm.tsx`, `WhatsAppWidget.tsx`)
- **Icons:** Lucide React & semantic inline SVG icons
- **SEO & Sitemap:** `@astrojs/sitemap`, canonical URLs, Open Graph, Twitter cards, JSON-LD (`LocalBusiness`, `Service`, `FAQPage`), Breadcrumb microdata
- **Hosting Target:** Cloudflare Pages + Cloudflare Pages Functions (`functions/api/contact.ts`)

## Routes

- `/` — Home
- `/about` — About
- `/services` — All Services Overview
- `/services/enterprise-networking` — Enterprise Networking
- `/services/industrial-iot` — Industrial IoT
- `/services/network-security` — Network Security
- `/services/cloud-services` — Cloud Services
- `/services/ai-solutions` — AI Solutions & Intelligent Automation
- `/services/web-development` — Web Development
- `/services/mobile-app-development` — Mobile App Development
- `/services/digital-marketing` — Digital Marketing
- `/industries` — Industries We Serve
- `/contact` — Contact & Project Enquiry
- `/privacy-policy` — Privacy Policy

## Configuration

All brand, contact, social, navigation, service, and industry data are centralized in `src/config/`:

- `src/config/site.ts` — Brand name, positioning statement, canonical URL, logo path, 2027 copyright & development credit
- `src/config/contact.ts` — Official address (`Anantapur - 515001, Andhra Pradesh, India`), business/sales emails, private chatbot WhatsApp configuration (used only in WhatsApp redirect URL generation and never rendered in visible text), Google Form URL, and Google Maps embed
- `src/config/social.ts` — Instagram, Facebook, and configurable YouTube URL
- `src/config/navigation.ts` — Header, dropdown, footer, and enquiry dropdown options
- `src/config/services.ts` — Full structured definitions for all 8 services
- `src/config/industries.ts` — Structured data for all 9 industry sectors

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell with restricted script policies, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Production Build & Type Checking

```bash
npm run check
npm run typecheck
npm run build
```

Build output is written to `dist/`.

## Cloudflare Pages Deployment

1. Connect the repository to **Cloudflare Pages** (or deploy with Wrangler).
2. Configure the build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Configure environment variables in **Cloudflare Pages → Settings → Environment variables** for `/api/contact` (`functions/api/contact.ts`):
   - Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (`veereshk@radheitnetworks.com`), **or** set `CONTACT_WEBHOOK_URL` to forward validated submissions server-side.
   - See `.dev.vars.example` for reference.
4. Direct URL navigation and page refreshes across all routes work natively via static directory HTML outputs (`dist/<route>/index.html`).
